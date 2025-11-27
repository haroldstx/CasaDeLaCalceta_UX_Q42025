var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var productsRouter = require("./routes/products");
var categoryRoutes = require("./routes/category");
var subcategoryRoutes = require("./routes/subcategory");
var inventarioRoutes = require("./routes/inventario_transaccion");
var alertaRoutes = require("./routes/alerta_stock");
var facturaRouter = require("./routes/factura");
var saleRoutes = require("./routes/sale");
var saleDetailRoutes = require("./routes/sale_detail");
var cartRoutes = require("./routes/cart");
var cartDetailRoutes = require("./routes/cart_detail");

var swaggerJsDocs = require("swagger-jsdoc");
var swaggerUI = require("swagger-ui-express");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/api/users", usersRouter);
app.use("/api/products", productsRouter);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subcategoryRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/sale-details", saleDetailRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/cart-details", cartDetailRoutes);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
