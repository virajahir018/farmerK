import Products from './productComponents/Products';
import ProductSidebar from './productComponents/ProductSidebar';


export default function Home() {

  return (
    <div><Products/></div>
    // <div className="px-4 py-8">

    //   <div className="max-w-7xl mx-auto mb-8">
    //     <h1 className="text-3xl md:text-4xl font-extrabold text-green-900">
    //       FarmerK Products
    //     </h1>
    //     <p className="text-gray-500 mt-2">
    //       Explore fresh products directly from our farmers.
    //     </p>
    //   </div>

    //   <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">

    //     {/* Sidebar */}
    //     <ProductSidebar />

    //     {/* Products */}
    //     <div>
    //       <Products />
    //     </div>

    //   </div>
    // </div>
  )
}

