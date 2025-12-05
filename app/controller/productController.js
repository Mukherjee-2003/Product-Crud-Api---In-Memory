const statusCodes = require("../helper/statusCode");

//* My Database
let products = [];

class ProductController {
  async homepage(req, res) {
    try {
      res.send("Hello World");
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }

  // *===============================CREATE PRODUCT=================================================
  async createProduct(req, res) {
    try {
      const { name, price, category, description } = req.body;
      if (
        !name?.trim() ||
        !price?.trim() ||
        !category?.trim() ||
        !description?.trim()
      ) {
        return res.status(statusCodes.BAD_REQUEST).json({
          status: false,
          message: "All fields are required",
        });
      }
      const newProduct = {
        _id: Date.now().toString(),
        name,
        price,
        inStock: true,
        category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      products.push(newProduct);
      console.log("Products: ", products);
      return res.status(statusCodes.CREATED).json({
        status: true,
        message: "New product data created successfully",
        data: newProduct,
      });
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }
  // *===============================CREATE PRODUCT END=================================================
  // *==================================ALL PRODUCTS=================================================
  async getProducts(req, res) {
    try {
      if (!products.length > 0) {
        return res
          .status(statusCodes.OK)
          .send("No product data was found in the database");
      }
      return res.status(statusCodes.OK).json({
        status: true,
        message: "All products data fetched successfully from the database",
        total: products.length,
        data: products,
      });
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }
  // *==================================ALL PRODUCTS END=================================================

  //   *=============================SINGLE PRODUCT==============================================
  async getProduct(req, res) {
    try {
      const { id } = req.params;
      const foundProduct = products.find((product) => product._id === id);
      if (!foundProduct) {
        return res.status(statusCodes.NOT_FOUND).json({
          status: false,
          message: "No product was found of that id",
        });
      }
      return res.status(statusCodes.OK).json({
        status: true,
        message: "Product id matched, data fetched successfully",
        data: foundProduct,
      });
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }

  //   *=============================SINGLE PRODUCT END==============================================
  //   *================================UPDATE PRODUCT===============================================
  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const existProduct = products.find((product) => product._id === id);
      if (!existProduct) {
        return res.status(statusCodes.NOT_FOUND).json({
          status: false,
          message: "Cannot update because no product was found of that id",
        });
      } 
      console.log(req.body);
      const productIndex = products.findIndex((product) => product._id === id);
      const updatedProduct = {
        ...products[productIndex],
        ...req.body,
      };
      products[productIndex] = updatedProduct;
      return res.status(statusCodes.OK).json({
        status: true,
        message: "Product data was updated successfully",
        data: updatedProduct,
      });
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }
  //   *================================UPDATE PRODUCT END===============================================

  // *==================================DELETE PRODUCT===============================================
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const existProduct = products.find((product) => product._id === id);
      if (!existProduct) {
        return res.status(statusCodes.NOT_FOUND).json({
          status: false,
          message:
            "Cannot perform delete because no product was found of that id",
        });
      }
      products = products.filter((product) => product._id !== id);
      return res.status(statusCodes.OK).json({
        status: true,
        message: "Product data deleted successfully",
      });
    } catch (error) {
      res.status(statusCodes.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }
  // *==================================DELETE PRODUCT END===============================================
}

module.exports = new ProductController();
