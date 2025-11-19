Feature: Autenticación de usuarios en Sauce Demo
    Como usuario de Sauce Demo
    Quiero poder iniciar sesión en la aplicación
    Para acceder a las funcionalidades de compra

    Background:
        Given que el usuario está en la página de inicio de sesión

    @login @happy
    Scenario: Iniciar sesión exitoso con credenciales válidas (standard_user)
        When el usuario ingresa el nombre de usuario "standard_user"
        And el usuario ingresa la contraseña "secret_sauce"
        And el usuario hace clic en el botón de inicio de sesión
        Then el usuario debería ser redirigido a la página de productos
        And la página debería mostrar el título "Products"
        And cada producto debería mostrar una imagen diferente
        
    @login @unhappy
    Scenario: Intento de inicio de sesión con usuario bloqueado (locked_out_user)
        When el usuario ingresa el nombre de usuario "locked_out_user"
        And el usuario ingresa la contraseña "secret_sauce"
        And el usuario hace clic en el botón de inicio de sesión
        Then debería mostrarse un mensaje de error
        And el mensaje de error debería contener "Epic sadface: Sorry, this user has been locked out"

    @login @unhappy
    Scenario: Intento de inicio de sesión con credenciales inválidas
        When el usuario ingresa el nombre de usuario "invalid_user"
        And el usuario ingresa la contraseña "invalid_password"
        And el usuario hace clic en el botón de inicio de sesión
        Then debería mostrarse un mensaje de error
        And el mensaje de error debería contener "Epic sadface: Username and password do not match"

    @login @unhappy
    Scenario: Intento de inicio de sesión sin credenciales
        When el usuario ingresa el nombre de usuario ""
        And el usuario ingresa la contraseña ""
        And el usuario hace clic en el botón de inicio de sesión
        Then debería mostrarse un mensaje de error
        And el mensaje de error debería contener "Epic sadface: Username is required"

#La especial (creo)
    @login @unhappy @known_bug
    Scenario: El usuario problem_user ve imágenes de productos repetidas
        When el usuario ingresa el nombre de usuario "problem_user"
        And el usuario ingresa la contraseña "secret_sauce"
        And el usuario hace clic en el botón de inicio de sesión
        Then el usuario debería ser redirigido a la página de productos
        And las imágenes de los productos deberían estar repetidas

#La yapa por si todos los scenarios lo quieren en un solo scenario outline, véase el step
    @login @especial
    Scenario Outline: Validación de accesos en Sauce Demo
        When el usuario ingresa el nombre de usuario "<usuario>"
        And el usuario ingresa la contraseña "<password>"
        And el usuario hace clic en el botón de inicio de sesión
        # Resultado depende del usuario
        Then el resultado para "<tipo>" debería ser "<mensaje>"

        Examples:
        | usuario          | password         | tipo        | mensaje                                             |
        | standard_user    | secret_sauce     | happy       | Products                                            |
        | locked_out_user  | secret_sauce     | unhappy     | Epic sadface: Sorry, this user has been locked out  |
        | invalid_user     | invalid_password | unhappy     | Epic sadface: Username and password do not match    |
        |                  |                  | unhappy     | Epic sadface: Username is required                  |
        | problem_user     | secret_sauce     | known_bug   | BUG_REPEATED_IMAGES                                 |
