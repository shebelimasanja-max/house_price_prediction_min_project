from flask import Flask,render_template,request,jsonify
import pandas as pd
import joblib
app=Flask(__name__)

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/submit_json',methods=['POST'])
def submit_operations():
    data=request.get_json()
    dictionary_data={
        "area":[float(data['area'])],
        "bedrooms":[int(data['bedrooms'])],
        "bathrooms":[int(data['bathrooms'])],
        "floors":[int(data['floors'])],
        "age":[int(data['age'])],
        "distance":[float(data['distance'])],
        "garage":[int(data['garage'])],
        "parking":[int(data['parking'])],
        "garden":[int(data['garden'])],
        "security":[int(data['security'])],
        "school_nearby":[int(data['school'])],
        "hospital_nearby":[int(data['hospital'])],
        "shopping_mall_nearby":[int(data['shopping'])],
        "public_transport":[int(data['transport'])],
        "crime_rate":[float(data['crime'])],
        "population_density":[int(data['population'])],
        "location":[(data['location'])],
        "income_level":[(data['income'])]
    }
    df=pd.DataFrame(dictionary_data)
    model=joblib.load('models/house_price_model.pkl')
    predicted_value=model.predict(df)
    return {
        "result":round(predicted_value[0],4),
        "color":"red",
        "fontweight":'bold',
        "fontsize":'30px'
    }

if (__name__)==("__main__"):
    app.run(debug=True)
else:print("ERROR")