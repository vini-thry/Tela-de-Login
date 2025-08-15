const { isValidElement } = require("react");

function create (){

}

function validateFild(){
    const EmailValid = isEmailValid();
    document.getElementById('password_forget').disabled = !EmailValid; /*pq disabled tem que ser o contrario: 
                                                                        quando EmailValid for False, disabled tem que ser True */
    const PasswordValid = isPassworldValid();
    document.getElementById('button_enter').disabled = !PasswordValid || !EmailValid // mesma coisa mas pra senha
}

// funções de validação de email
  function isEmailValid(){
        const email = document.getElementById('email').value;
        if(!email){
            return false
        }
        return emailIsValid(email)
    }

    function emailIsValid (email) {
  return /\S+@\S+\.\S+/.test(email)
}

// função de validação de senha
 function isPassworldValid(){
    const password = document.getElementById('password').value;
    if(!password){
        return false;
    }
    return true;
 }

