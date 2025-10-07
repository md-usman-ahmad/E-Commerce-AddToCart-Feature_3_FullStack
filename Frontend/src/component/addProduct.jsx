import axios from "axios";
import { useRef } from "react"

export function AddProduct(){
    const imgsrcRef = useRef();
    const titleRef = useRef();
    const sloganRef = useRef();
    const priceRef = useRef();

    function addingProductIntoDB(){
        console.log(imgsrcRef.current.value,titleRef.current.value,sloganRef.current.value,priceRef.current.value);
        axios.post("http://localhost:4000/Electronics",
            {
                imgsrc : imgsrcRef.current.value,
                title : titleRef.current.value, 
                slogan : sloganRef.current.value,
                price : priceRef.current.value
            }
        )
        .then(function(response){
            console.log("response = ",response);
            alert(response.data);
        })
        .catch(function(error){
            console.log("error = ",error);
        })
    }

    return (
        <>
        <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl max-h-[88vh] mx-auto bg-white rounded-2xl shadow-xl p-10">
            <h2 className="text-2xl font-bold text-purple-600 mb-5 flex items-center">
                <span className="bg-purple-100 p-2 rounded-lg mr-3">🎨</span>
                Product Information Form
            </h2>
            <div className="flex flex-col gap-2 ">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-xl">
                    <label className="flex items-center text-blue-700 font-semibold mb-2">
                        📸 Image Source
                    </label>
                    <input ref={imgsrcRef} type="url" placeholder="https://..." className="w-full p-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 transition-colors"/>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-xl">
                    <label className="flex items-center text-green-700 font-semibold mb-2">
                        ✨ Title
                    </label>
                    <input ref={titleRef} type="text" placeholder="Product name..." className="w-full p-3 border-2 border-green-200 rounded-lg focus:border-green-500 transition-colors"/>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-3 rounded-xl">
                    <label className="flex items-center text-yellow-700 font-semibold mb-2">
                        💭 Slogan
                    </label>
                    <input ref={sloganRef} type="text" placeholder="Catchy phrase..." className="w-full p-3 border-2 border-yellow-200 rounded-lg focus:border-yellow-500 transition-colors"/>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-3 rounded-xl">
                    <label className="flex items-center text-red-700 font-semibold mb-2">
                        💰 Price
                    </label>
                    <input ref={priceRef} type="text" placeholder="0.00" className="w-full p-3 border-2 border-red-200 rounded-lg focus:border-red-500 transition-colors"/>
                </div>
            </div>
            <button className="w-50 mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition-colors"
            onClick={addingProductIntoDB}
            >
                Save Product
            </button>
        </div>
        </>
    )
}