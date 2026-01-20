import axios from "axios";

import Swal from "sweetalert2";
import useAuth from "../Hook/UseAuth";
import UseAxiosSecure from "../Hook/UseAxiosSecure";


const CreateAproducts = () => {
    const {user}=useAuth()
    const axiosSecure = UseAxiosSecure()
  const handlecreateproducts = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const image = e.target.image.value;
    const min_price = e.target.min_price.value;
    const max_price = e.target.max_price.value;

    console.log(title, image, min_price, max_price);
    const newProduct = { title, image, min_price, max_price ,email:user.email,seller_name:user.displayName};

    // axios.post("http://localhost:3000/products", newProduct).then((data) => {
    //   console.log(data.data);
    //   if (data.data.insertedId) {
    //     Swal.fire({
    //       position: "top-end",
    //       icon: "success",
    //       title: "Your product has been created.",
    //       showConfirmButton: false,
    //       timer: 1500,
    //     });
    //   }
    // });

    axiosSecure.post('/products',newProduct)
    .then(data=>{
        console.log(data.data)
        
    })
  };
  return (
    <div className="lg:w-1/2 mx-auto shadow-2xl p-4 rounded-2xl my-20">
      <h2 className="font-bold text-2xl text-center">Create A Products</h2>
      <form onSubmit={handlecreateproducts}>
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" name="title" className="input w-full" />
          {/* email */}
          <label className="label">Image URL</label>
          <input type="text" className="input w-full" name="image" />
          {/* bid amount */}
          <label className="label">Min Price</label>
          <input
            type="text"
            name="min_price"
            className="input w-full"
            placeholder="min price"
          />
          <label className="label">max price</label>
          <input
            type="text"
            name="max_price"
            className="input w-full"
            placeholder="max price"
          />
          <button className="btn btn-neutral mt-4">Create A products</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateAproducts;
