Feature: Proceso de checkout en Sauce Demo
  Como usuario autenticado con productos en el carrito
  Quiero completar el proceso de compra
  Para adquirir los productos que necesito

  Background:
    Given que el usuario está en la página de inicio de sesión
    When el usuario inicia sesión como "standard_user" con contraseña "secret_sauce"
    And el usuario agrega el producto "Sauce Labs Backpack" al carrito
    And el usuario hace clic en el icono del carrito
    Then el usuario debería estar en la página del carrito

  @checkout @complete
  Scenario: Completar el proceso de compra exitosamente
    When el usuario hace clic en el botón de checkout
    Then el usuario debería estar en la página de información de checkout
    When el usuario ingresa la información de checkout:
      | firstName | lastName | postalCode |
      | John      | Doe      | 12345      |
    And el usuario hace clic en continuar
    Then el usuario debería estar en la página de resumen de checkout
    When el usuario hace clic en finalizar
    Then el usuario debería estar en la página de confirmación
    And debería mostrarse el mensaje "Thank you for your order"

  @checkout @complete
  Scenario: Completar compra con múltiples productos
    Given el usuario regresa a la página de productos
    When el usuario agrega el producto "Sauce Labs Bike Light" al carrito
    And el usuario hace clic en el icono del carrito
    And el usuario hace clic en el botón de checkout
    When el usuario ingresa la información de checkout:
      | firstName | lastName | postalCode |
      | Jane      | Smith    | 54321      |
    And el usuario hace clic en continuar
    And el usuario hace clic en finalizar
    Then el usuario debería estar en la página de confirmación
    And debería mostrarse el mensaje "Thank you for your order"

  @checkout @validation
  Scenario: Validar que se requiere información de checkout
    When el usuario hace clic en el botón de checkout
    Then el usuario debería estar en la página de información de checkout
    When el usuario hace clic en continuar
    Then debería mostrarse un mensaje de error
