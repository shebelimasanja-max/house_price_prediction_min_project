const predict_button=document.getElementById('predict_button')
const cancel_button=document.getElementById('cancel_button')
const message_result=document.getElementById('result')


predict_button.addEventListener('click',async function(event) {
    event.preventDefault();
    let area=document.getElementById('area').value;
    let bedrooms=document.getElementById('bedrooms').value;
    let bathrooms=document.getElementById('bathrooms').value;
    let floors=document.getElementById('floors').value;
    let age=document.getElementById('age').value;
    let distance=document.getElementById('distance').value;
    let garage=document.getElementById('garage').value;
    let parking=document.getElementById('parking').value;
    let garden=document.getElementById('garden').value;
    let security=document.getElementById('security').value;
    let school=document.getElementById('school').value;
    let hospital=document.getElementById('hospital').value;
    let shopping=document.getElementById('shopping').value;
    let crime=document.getElementById('crime').value;
    let transport=document.getElementById('transport').value;
    let population=document.getElementById('population').value;
    let location=document.getElementById('location').value;
    let income=document.getElementById('income').value;
    if (area.trim()=="" || age.trim()=="" || bedrooms.trim()=="" || bathrooms.trim()==""
        || floors.trim()=="" || distance.trim()=="" || garage.trim()=="" ||
        parking.trim()=="" || garden.trim()=="" || security.trim()=="" || school.trim()=="" ||
        hospital.trim()=="" || shopping.trim()=="" || crime.trim()=="" ||
        transport.trim()=="" || population.trim()==""){
        message_result.textContent="Error: Fill all fields, then proceed";
        message_result.style.color="red";
        message_result.style.fontSize='20px';
    }
    else{
        const body_json={
        "area":area,
        "bedrooms":bedrooms,
        "bathrooms":bathrooms,
        "floors":floors,
        "age":age,
        "distance":distance,
        "garage":garage,
        "parking":parking,
        "garden":garden,
        "security":security,
        "school":school,
        "hospital":hospital,
        "shopping":shopping,
        "crime":crime,
        "transport":transport,
        "population":population,
        "location":location,
        "income":income

    };
    let response=await fetch('/submit_json',{
        method:'POST',
        headers:{
            "Content-Type":'application/json'
        },
        body:JSON.stringify(body_json)
    });

    const data=await response.json();
    message_result.textContent="PRICE: "+data.result.toLocaleString('en-TZ',{
        style:'currency',
        currency:"TZS"
    });
    message_result.style.color=data.color;
    message_result.style.fontWeight=data.fontweight;
    message_result.style.fontSize=data.fontsize;
}
})

cancel_button.addEventListener('click',(params)=>{
    params.preventDefault();
    document.getElementById('area').value="";
    document.getElementById('bedrooms').value="";
    document.getElementById('bathrooms').value="";
    document.getElementById('floors').value="";
    document.getElementById('age').value="";
    document.getElementById('distance').value="";
    document.getElementById('garage').value="";
    document.getElementById('parking').value="";
    document.getElementById('garden').value="";
    document.getElementById('security').value="";
    document.getElementById('school').value="";
    document.getElementById('hospital').value="";
    document.getElementById('shopping').value="";
    document.getElementById('crime').value="";
    document.getElementById('transport').value="";
    document.getElementById('population').value="";
    document.getElementById('location').value="premium";
    document.getElementById('income').value="high";
    message_result.textContent="RESULT";
    message_result.style.color="black";
    message_result.style.fontSize="16px";

});