const express = require("express");
const router = express.Router();
const path = require("path");
const { homepage, createProduct , getProducts,getProduct,updateProduct,deleteProduct} = require(path.join(
  __dirname,
  "..",
  "controller",
  "productController"
));

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create new product
 *     tags:
 *       - Product
 *     produces: 
 *       - application/json
 *     requestBody: 
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: 
 *                 type: string
 *                 example: "T-shirt"
 *               price: 
 *                 type: string
 *                 example: "750"
 *               category: 
 *                 type: string
 *                 example: "Clothes"
 *               description: 
 *                 type: string
 *                 example: "Style is worth it"
 *             
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Bad request - Missing Fields
 *       500:
 *         description: Internal Server Error
 */
// * Create Product Route
router.route("/").get(getProducts);

/**
 * @swagger
 * /api/products:                
 *   get:                    
 *     summary: Get all products  
 *     tags: 
 *       - Product     
 *     responses:            
 *       200:                
 *         description: List of all products
 *       500:                
 *         description:  Internal Server Error
 */
// * All Products Route
router.route("/").post(createProduct);
/**
 * @swagger
 * /api/products/{id}:          
 *   get:
 *     summary: Get a single product by ID
 *     tags: 
 *       - Product
 *     parameters:           
 *       - in: path          
 *         name: id          
 *         required: true   
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found  
 *       500:
 *         description:  Internal Server Error 
 */
// * Single Product Route
router.route("/:id").get(getProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update product
 *     tags: 
 *       - Product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: string
 *               category:
 *                 type: string
 *             required: []
 *     responses:
 *       200:
 *         description: Product updated
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
// *Update Product Route
router.route("/:id").put(updateProduct);
/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The product ID
 *     responses:
 *       200:
 *         description: Product was deleted
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
// * Delete Product Route
router.route("/:id").delete(deleteProduct);

module.exports = router;
