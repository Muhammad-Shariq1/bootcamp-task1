import React, { useEffect, useState } from 'react'
import DashBoardLayout from '../../components/layouts/DashboardLayout'
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import { IoMdCard } from 'react-icons/io';
import InfoCard from '../../components/cards/infocard';

import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import { addThousandsSeperator } from '../../utils/helper';
import RecentTransaction from '../../components/Dashoard/RecentTransaction';

const Home = () => {
    useUserAuth();

    const navigate = useNavigate()
    const[dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);

    
    try{
      const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`
);
if (response.data){
  setDashboardData(response.data);
  }
}  catch(error){
      console.log("something went wrong, please try again",error);
    }finally{
      setLoading(false);
    
    }
  }

  useEffect(() =>{
    fetchDashboardData();
  },[]);



  return (
    <DashBoardLayout activeMenu="Dashboard" >
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6' >
          
          <InfoCard
          icon={<LuWalletMinimal className="text-xl"/>}
          label= "Total Balance"
          value = {addThousandsSeperator(dashboardData?.totalBalance) || 0}
          color= "bg-indigo-500"
          />

          <InfoCard
          icon={<IoMdCard className="text-xl"/>}
          label= "Total Income"
          value = {addThousandsSeperator(dashboardData?.totalIncome) || 0}
          color= "bg-emerald-500"
          />

          <InfoCard
          icon={<LuHandCoins className="text-xl"/>}
          label= "Total Expense"
          value = {addThousandsSeperator(dashboardData?.totalExpenses) || 0}
          color= "bg-rose-500"
          />
        </div>

        <div className='grid grid-cols-1 gap-6 mt-8' >
          <RecentTransaction
          transactions = {dashboardData?.recentTransactions}
          onSeeMore ={() => navigate("/expense")}
          />
        </div>

  </div>
    </DashBoardLayout>
  )

}
export default Home