import { randomUUID } from 'node:crypto'
import { products } from '../../src/products.js'

const json = (statusCode, payload) => ({
  statusCode,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  body: JSON.stringify(payload),
})
const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '')
const clean = (value, max = 120) => String(value ?? '').trim().slice(0, max)
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
const validCpf = (cpf) => {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false
  const digit = (length) => {
    let sum = 0
    for (let i = 0; i < length; i += 1) sum += Number(cpf[i]) * (length + 1 - i)
    const remainder = (sum * 10) % 11
    return remainder === 10 ? 0 : remainder
  }
  return digit(9) === Number(cpf[9]) && digit(10) === Number(cpf[10])
}
const getHeader = (headers, key) => headers?.[key] ?? headers?.[key.toLowerCase()] ?? ''
const sameOrigin = (event) => {
  const origin = getHeader(event.headers, 'origin')
  const host = getHeader(event.headers, 'x-forwarded-host') || getHeader(event.headers, 'host')
  const proto = getHeader(event.headers, 'x-forwarded-proto') || 'https'
  if (!origin || !host) return false
  try { return new URL(origin).origin === proto + '://' + host } catch { return false }
}
const cents = (amount) => Math.round(Number(amount) * 100)
const eligibleGiftWrap = (product) => ['Presentes', 'Acessórios e Tecnologia'].includes(product.category)

function resolveItems(inputItems) {
  if (!Array.isArray(inputItems) || inputItems.length < 1 || inputItems.length > 50) {
    throw new Error('Confira os itens do carrinho.')
  }
  return inputItems.map((input) => {
    const product = products.find((item) => item.id === input?.id)
    const quantity = Number(input?.quantity)
    if (!product || product.price == null || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      throw new Error('Um item do carrinho está indisponível ou sem preço definido.')
    }
    const variants = product.variants || {}
    const color = clean(input.color, 80)
    const model = clean(input.model, 120)
    const voltage = clean(input.voltage, 40)
    if (color && Array.isArray(variants.colors) && !variants.colors.includes(color)) throw new Error('A cor selecionada não está disponível.')
    if (model && Array.isArray(variants.models) && !variants.models.includes(model)) throw new Error('O modelo selecionado não está disponível.')
    const voltageOptions = variants.voltageOptions || (variants.voltage ? [variants.voltage] : [])
    if (voltage && voltageOptions.length && !voltageOptions.includes(voltage)) throw new Error('A voltagem selecionada não está disponível.')
    const giftWrap = input.giftWrap === true
    if (giftWrap && !eligibleGiftWrap(product)) throw new Error('A embalagem para presente não está disponível para este item.')
    const basePrice = variants.colorPrices?.[color] ?? product.price
    const unitCents = cents(basePrice) + (giftWrap ? 1500 : 0)
    const pixUnitCents = product.pixPrice == null ? null : cents(product.pixPrice) + (giftWrap ? 1500 : 0)
    if (!Number.isSafeInteger(unitCents) || unitCents < 1 || (pixUnitCents != null && (!Number.isSafeInteger(pixUnitCents) || pixUnitCents < 1))) throw new Error('O preço de um item não é válido.')
    const variantLabel = [color, model, voltage].filter(Boolean).join(' · ')
    const title = clean(product.name + (variantLabel ? ' · ' + variantLabel : '') + (giftWrap ? ' · embalagem para presente' : ''), 240)
    return {
      id: product.id,
      title,
      description: clean(product.detail || product.name, 500),
      quantity,
      unitCents,
      pixUnitCents,
      lineCents: unitCents * quantity,
      category: product.category,
    }
  })
}

const receiverAddress = (customer) => ({
  zip_code: customer.zipCode,
  street_name: customer.street,
  street_number: customer.number,
  apartment: customer.complement || undefined,
  city_name: customer.city,
  state_name: customer.state,
})
const payerInfo = (customer, cpf) => {
  const parts = customer.fullName.split(/\s+/)
  const phone = onlyDigits(customer.phone)
  const payer = {
    email: customer.email,
    first_name: parts[0],
    last_name: parts.slice(1).join(' ') || parts[0],
    phone: { area_code: phone.slice(0, 2), number: phone.slice(2) },
    address: {
      zip_code: customer.zipCode,
      street_name: customer.street,
      street_number: customer.number,
    },
  }
  if (cpf) payer.identification = { type: 'CPF', number: cpf }
  return payer
}

export const handler = async (event) => {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN
  if (!token) return json(503, { error: 'Checkout indisponível: configure MERCADOPAGO_ACCESS_TOKEN nas variáveis da Netlify.' })

  if (event.httpMethod === 'GET') {
    const paymentId = clean(event.queryStringParameters?.paymentId, 32)
    const email = clean(event.queryStringParameters?.email, 254).toLowerCase()
    if (!/^\d{5,32}$/.test(paymentId) || !validEmail(email)) return json(400, { error: 'Consulta de pagamento inválida.' })
    try {
      const response = await fetch('https://api.mercadopago.com/v1/payments/' + encodeURIComponent(paymentId), {
        headers: { Authorization: 'Bearer ' + token },
      })
      if (!response.ok) return json(502, { error: 'Não foi possível consultar o status com o gateway.' })
      const payment = await response.json()
      if (String(payment.payer?.email || '').toLowerCase() !== email) return json(404, { error: 'Pagamento não encontrado.' })
      return json(200, { status: payment.status, status_detail: payment.status_detail })
    } catch {
      return json(502, { error: 'Não foi possível consultar o status com o gateway.' })
    }
  }

  if (event.httpMethod !== 'POST') return json(405, { error: 'Método não permitido.' })
  if (!sameOrigin(event)) return json(403, { error: 'Origem não permitida.' })
  if ((event.body || '').length > 30000) return json(413, { error: 'O pedido excede o tamanho permitido.' })

  let body
  try { body = JSON.parse(event.body || '{}') } catch { return json(400, { error: 'Pedido inválido.' }) }
  const method = body.method
  if (!['pix', 'card'].includes(method)) return json(400, { error: 'Escolha Pix ou cartão.' })

  const input = body.customer || {}
  const customer = {
    fullName: clean(input.fullName, 120),
    email: clean(input.email, 254).toLowerCase(),
    phone: clean(input.phone, 24),
    zipCode: onlyDigits(input.zipCode),
    street: clean(input.street, 120),
    number: clean(input.number, 20),
    complement: clean(input.complement, 80),
    neighborhood: clean(input.neighborhood, 80),
    city: clean(input.city, 80),
    state: clean(input.state, 2).toUpperCase(),
  }
  const phoneDigits = onlyDigits(customer.phone)
  if (customer.fullName.split(/\s+/).filter(Boolean).length < 2 || !validEmail(customer.email) ||
      phoneDigits.length < 10 || phoneDigits.length > 11 || customer.zipCode.length !== 8 ||
      !customer.street || !customer.number || !customer.neighborhood || !customer.city ||
      !/^[A-Z]{2}$/.test(customer.state)) {
    return json(400, { error: 'Confira seus dados de contato e o endereço de entrega.' })
  }
  const cpf = onlyDigits(input.cpf)
  if (method === 'pix' && !validCpf(cpf)) return json(400, { error: 'Informe um CPF válido para gerar o Pix.' })
  if (method === 'card' && cpf && !validCpf(cpf)) return json(400, { error: 'Confira o CPF informado.' })

  let items
  try { items = resolveItems(body.items) } catch (error) { return json(400, { error: error.message }) }
  const subtotalCents = items.reduce((sum, item) => sum + item.lineCents, 0)
  const specialPixSavingsCents = items.reduce((sum, item) => sum + (item.pixUnitCents == null ? 0 : Math.max(0, item.unitCents - item.pixUnitCents) * item.quantity), 0)
  const regularPixSubtotalCents = items.reduce((sum, item) => sum + (item.pixUnitCents == null ? item.lineCents : 0), 0)
  const discountCents = method === 'pix' ? specialPixSavingsCents + Math.round(regularPixSubtotalCents * 0.25) : 0
  const totalCents = subtotalCents - discountCents
  if (totalCents < 1) return json(400, { error: 'O total do pedido precisa ser maior que zero.' })

  const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestId || '')
    ? body.requestId
    : randomUUID()
  const orderId = randomUUID()
  const payer = payerInfo(customer, cpf || '')
  const gatewayItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    quantity: item.quantity,
    unit_price: (method === 'pix' && item.pixUnitCents != null ? item.pixUnitCents : item.unitCents) / 100,
    currency_id: 'BRL',
  }))
  const address = receiverAddress(customer)

  try {
    if (method === 'pix') {
      const response = await fetch('https://api.mercadopago.com/v1/payments', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          'X-Idempotency-Key': requestId,
        },
        body: JSON.stringify({
          transaction_amount: totalCents / 100,
          description: 'Pedido Vitrine ' + orderId.slice(0, 8),
          payment_method_id: 'pix',
          payer,
          additional_info: {
            items: gatewayItems.map(({ currency_id, ...item }) => item),
            shipments: { receiver_address: address },
          },
          external_reference: orderId,
        }),
      })
      if (!response.ok) {
        console.error('Mercado Pago Pix request failed with status', response.status)
        return json(502, { error: 'O Mercado Pago não conseguiu gerar o Pix. Confira os dados e tente novamente.' })
      }
      const payment = await response.json()
      const transaction = payment.point_of_interaction?.transaction_data
      if (!payment.id || !transaction?.qr_code) return json(502, { error: 'O gateway não retornou os dados do Pix.' })
      return json(200, {
        paymentId: String(payment.id),
        qrCode: transaction.qr_code,
        qrCodeBase64: transaction.qr_code_base64 || '',
        ticketUrl: transaction.ticket_url || '',
        amount: totalCents / 100,
        subtotal: subtotalCents / 100,
        discount: discountCents / 100,
      })
    }

    const siteOrigin = getHeader(event.headers, 'origin')
    const baseUrl = siteOrigin || process.env.URL || 'https://vitrineblackfriday.netlify.app'
    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: gatewayItems,
        payer,
        shipments: { receiver_address: address },
        payment_methods: {
          excluded_payment_types: [{ id: 'bank_transfer' }, { id: 'ticket' }],
          installments: 12,
        },
        back_urls: {
          success: baseUrl + '/checkout?payment=returned',
          pending: baseUrl + '/checkout?payment=pending',
          failure: baseUrl + '/checkout?payment=failure',
        },
        auto_return: 'approved',
        external_reference: orderId,
        statement_descriptor: 'VITRINE',
        metadata: { order_id: orderId, payment_method_selected: 'card' },
      }),
    })
    if (!response.ok) {
      console.error('Mercado Pago preference request failed with status', response.status)
      return json(502, { error: 'Não foi possível abrir o checkout do Mercado Pago. Tente novamente.' })
    }
    const preference = await response.json()
    const checkoutUrl = preference.init_point || preference.sandbox_init_point
    if (!checkoutUrl) return json(502, { error: 'O gateway não retornou o link de pagamento.' })
    return json(200, {
      checkoutUrl,
      subtotal: subtotalCents / 100,
      total: subtotalCents / 100,
      orderId,
    })
  } catch {
    return json(502, { error: 'Falha de comunicação com o gateway. Tente novamente.' })
  }
}
