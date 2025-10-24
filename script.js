document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    
    console.log(`Nama Lengkap : ${firstName} ${lastName}`);

    alert(`Nama Lengkap : ${firstName} ${lastName}`);
});
