'use strict';
// Global Variables
const otpBoxList = document.querySelector('.otp-box-list');
const otpCountdownEl = document.querySelector('.otp-countdown');

let otp = '';
let intervalId = null;
let timeoutId = null;

// common Function
function randGenerator(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function UpdateEl(el, message, bgColor = '') {
  el.innerHTML = message;
  el.style.backgroundColor = bgColor;
}
function resetInput() {
  clearInterval(intervalId);
  otpCountdownEl.innerHTML = '';
  clearTimeout(timeoutId);
}

// OTP functions

function otpValidation() {
  const otpValidationEl = document.querySelector('.otp-validation');
  let inputOtp = '';

  [...otpBoxList.children].forEach(box => {
    inputOtp += box.value;
  });

  if (Number(inputOtp) === Number(otp)) {
    UpdateEl(otpValidationEl, 'OTP has been validate successfully!', '#0ca678');
    resetInput();
  } else {
    UpdateEl(otpValidationEl, 'OTP is Invalid!', '#f03e3e');
  }
}

function handleOtpGeneration() {
  const optGenrationEl = document.querySelector('.otp-generated');
  otp = randGenerator(1000, 9999);
  UpdateEl(optGenrationEl, `Generated OTP is : ${otp}`);
  handleOTPExpireCountDown();
}

function handleOTPExpireCountDown() {
  const otpExpireTime = 15000;
  const countDown = 1000;
  let otpExpireAfter = otpExpireTime / countDown;

  let num = otpExpireAfter;
  intervalId = setInterval(() => {
    UpdateEl(otpCountdownEl, `OTP will expire after ${num} sec`);
    num--;
  }, countDown);

  timeoutId = setTimeout(() => {
    UpdateEl(otpCountdownEl, 'OTP expired!');
    clearInterval(intervalId);
    handleOtpGeneration();
  }, otpExpireTime + 1000);
}

function handleOTPBox() {
  otpBoxList.addEventListener('input', e => {
    const element = e.target;
    const elementValue = element.value;

    if (isNaN(elementValue)) {
      element.value = '';
      return;
    }
    const nextElement = element.nextElementSibling;

    if (nextElement) {
      nextElement.focus();
    }
    otpValidation();
  });

  setTimeout(handleOtpGeneration, 2000);
}

// Main Function
handleOTPBox();
