const path = require('path')
const Products = require('./products')
const Orders = require('./orders')
const autoCatch = require('./lib/auto-catch')

/**
@@ -37,8 +38,11 @@ async function getProduct(req, res, next) {
  const { id } = req.params

  const product = await Products.get(id)
  //if (!product) {
  //  return next()
  //}
  if (!product) {
    return next()
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.json(product)
@@ -50,29 +54,74 @@ async function getProduct(req, res, next) {
 * @param {object} res 
 */
async function createProduct(req, res) {
  console.log('request body:', req.body)
  res.json(req.body)
  const product = await Products.create(req.body)
  res.json(product)
}

async function editProduct (req, res, next) {
  const change = req.body

  const product = await Products.edit(req.params.id, change)

  res.json(product)
}

async function deleteProduct (req, res, next) {
  const response = await Products.destroy(req.params.id)

  res.json(response)
}

async function createOrder (req, res, next) {
  const order = await Orders.create(req.body)

  res.json(order)
}

async function listOrders (req, res, next) {
  const { offset = 0, limit = 25, productId, status } = req.query

  const orders = await Orders.list({ 
    offset: Number(offset), 
    limit: Number(limit),
    productId, 
    status 
  })

  res.json(orders)
}

/**
 * Edit a product
 * Edit an existing order
 * @param {object} req
 * @param {object} res
 * @param {function} next
 */
async function editProduct(req, res, next) {
  console.log(req.body)
  res.json(req.body)
async function editOrder(req, res, next) {
  const change = req.body;
  const { id } = req.params;

  try {
    const updatedOrder = await Orders.edit(id, change);
    res.json(updatedOrder);
  } catch (err) {
    next(err); // Pass to error handler if order not found
  }
}

/**
 * Delete a product
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 * Delete an order
 * @param {object} req
 * @param {object} res
 */
async function deleteProduct(req, res, next) {
  res.json({ success: true })
async function deleteOrder(req, res, next) {
  const { id } = req.params;

  try {
    await Orders.destroy(id);
    res.status(204).send(); // No content response for successful deletion
  } catch (err) {
    next(err); // Pass to error handler if order not found
  }
}

module.exports = autoCatch({
@@ -81,5 +130,9 @@ module.exports = autoCatch({
  getProduct,
  createProduct,
  editProduct,
  deleteProduct
  deleteProduct,
  listOrders,
  createOrder,
  editOrder,
  deleteOrder
});