function submitBooking(){

if(!name.value||!phone.value||!aadhar.value||!checkin.value||!checkout.value){
alert("Please fill all required fields");
return;
}

let bookingID="AT"+Math.floor(Math.random()*100000);

let summaryText="Booking Confirmed\n"+
"Booking ID: "+bookingID+"\n"+
"Name: "+name.value;

summary.innerHTML=summaryText;

localStorage.setItem(bookingID,summaryText);

/* SHOW HASH KEY IN CONSOLE */
console.log("Hash Key (Booking ID):", bookingID);
console.log("Stored Value:", summaryText);

}