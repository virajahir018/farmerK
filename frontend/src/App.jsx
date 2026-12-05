import React from 'react'
import Navbar from './Navbar';
import AppRoutes from './routes/AppRoutes';
import "./index.css";

export default function App() {

  // const [isLogin, setIsLogin] = useState(false);

  // async function fetchdata() {

  //   try {
  //     const response = await userProfile();

  //     if (response.data.message === 'User profile') {
  //       setIsLogin(true);
  //     }
  //   } catch (error) {
  //     console.log('Profile API error:', error.response?.status, error.response?.data);

  //     if (error?.response?.status === 401) {
  //       setIsLogin(false);
  //     }
  //   }

  // }


  // useEffect(() => {

  //   fetchdata()

  // }, [])

  return (
    <div>
      <Navbar />
      <AppRoutes />
    </div>
  )
}