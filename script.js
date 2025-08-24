// console.log('hoiche vai')
// login btn function 
document.getElementById('login-btn').addEventListener('click', function (e) {
    e.preventDefault()
    // console.log('amare click dilen kno')
    const mobileNumber = 12345678910
    const pinNumber = 12345
    const mobileNumberValue = document.getElementById('mobile-number').value
    const mobileNumberConvert = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById('pin-number').value
    const pinNumberConvert = parseInt(pinNumberValue)
    // console.log(mobileNumberConvert, pinNumberConvert)

    if (mobileNumberConvert === mobileNumber && pinNumberConvert === pinNumber) {
        console.log('asho vatija vitore asho')
    }
    else {
        console.log('dure giya mor')
    }
})