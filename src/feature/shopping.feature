Feature: Gestión del carrito de compras en Sauce Demo
  Como usuario autenticado de Sauce Demo
  Quiero poder agregar productos al carrito
  Para realizar compras de los productos que necesito

Background:
    Given que el usuario está en la página de inicio de sesión
    When el usuario inicia sesión como "standard_user" con contraseña "secret_sauce"
    Then el usuario debería estar en la página de productos

    @shopping @addToCart
    Scenario: Agregar un producto al carrito desde la página de productos
        When el usuario agrega el producto "Sauce Labs Backpack" al carrito
        Then el contador del carrito debería mostrar "1"

    @shopping @addToCart
    Scenario: Agregar múltiples productos al carrito
        When el usuario agrega el producto "Sauce Labs Backpack" al carrito
        And el usuario agrega el producto "Sauce Labs Bike Light" al carrito
        And el usuario agrega el producto "Sauce Labs Bolt T-Shirt" al carrito
        Then el contador del carrito debería mostrar "3"

    @shopping @viewCart
    Scenario: Ver productos agregados en el carrito de compras
        When el usuario agrega el producto "Sauce Labs Backpack" al carrito
        And el usuario hace clic en el icono del carrito
        Then el usuario debería estar en la página del carrito
        And el carrito debería contener "1" producto
        And el producto "Sauce Labs Backpack" debería estar en el carrito

    @shopping @viewCart
    Scenario: Ver múltiples productos en el carrito de compras
        When el usuario agrega el producto "Sauce Labs Backpack" al carrito
        And el usuario agrega el producto "Sauce Labs Bike Light" al carrito
        And el usuario hace clic en el icono del carrito
        Then el usuario debería estar en la página del carrito
        And el carrito debería contener "2" productos
        And el producto "Sauce Labs Backpack" debería estar en el carrito
        And el producto "Sauce Labs Bike Light" debería estar en el carrito
