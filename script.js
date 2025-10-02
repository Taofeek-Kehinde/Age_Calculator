 const output_Year = document.querySelector(".output-year");
 const output_Month = document.querySelector(".output-month");
 const output_Day = document.querySelector(".output-day");
 const submit_btn = document.querySelector(".submit-btn");

 let isChecked = false;
 const input_year = document.querySelector("#year");
 const input_day = document.querySelector("#day");
 const input_month = document.querySelector("#month");


 const show_Error_day = document.querySelector(".error-day");
 const show_Error_month = document.querySelector(".error-month");
 const show_Error_year = document.querySelector(".error-year");
 submit_btn.addEventListener('click', CalculateDateTimeMonth);

 // day
 input_day.addEventListener('input', (e) => {

    if (+input_day.value > 31) {

        show_Error_day.textContent = "Must be a valid date";

        isChecked = false;
        return;
    } else {
        isChecked = true;
    }

    if (+input_day.value === 0) {

        isChecked = false;

        show_Error_day.textContent = 'This Field is required';
        isChecked = false;
    }
    else {
        show_Error_day.textContent = "";
    }
 });

 // Month
 input_month.addEventListener('input', (e) => {

    if (+input_month.value > 12) {

        show_Error_month.textContent = "Must be a valid month";

        isChecked = false;
        return;
    } else {
        isChecked = true;
    }
    if (+input_month.value === 0) {

        isChecked = false;

        error_month.textContent = 'This Field is required';
        isChecked = false;
    }
    else {
        show_Error_month.textContent = "";
    }
 });

// year
 input_year.addEventListener('input', (e) => {

    if (+input_year.value > 2023) {

        show_Error_year.textContent = "Must be a valid year";

        isChecked = false;
        return;
    } else {
        isChecked = true;
    }
    if (+input_year.value === 0) {

        isChecked = false;

        show_Error_year.textContent = 'This Field is required';
        isChecked = false;
    }
    else {
        show_Error_year.textContent = "";
    }
 });

   function CalculateDateTimeMonth() {
     if (isChecked) {
      let myCodng = `${input_month.value} /${input_day.value}/${input_year.value}`;
      console.log(myCodng);
      let myCodngObj = new Date(myCodng);
      let ageCalculate = Date.now() -myCodngObj;
      let ageDate = new Date(ageCalculate);
      let ageYears = ageDate.getFullYear() - 1970
      let ageMonth = ageDate.getMonth();
      let ageDay = ageDate.getUTCDate();

      output_Day.textContent = ageDay;
      output_Month.textContent = ageMonth
      output_Year.textContent = ageYears;
     } else {
        alert("please fill the form correctly ");
     }
   }