import React, { useEffect, useState } from 'react';
import DashBoardLayout from '../../components/layouts/DashboardLayout';
import TransactionInfoCard from '../../components/cards/TransactionInfoCard';
import AddTransactionForm from '../../components/Dashoard/AddTransactionForm';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import moment from 'moment';
import { LuPlus } from 'react-icons/lu';

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchIncomes = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.error("Error fetching incomes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddIncome = async (formData) => {
    try {
      const response = await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
        ...formData,
        amount: Number(formData.amount)
      });
      if (response.data) {
        setShowAddForm(false);
        fetchIncomes();
      }
    } catch (error) {
      console.error("Error adding income:", error);
      alert(error.response?.data?.message || "Failed to add income");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_INCOME, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'income_details.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Error downloading excel:", error);
    }
  };

  const handleDeleteIncome = async (id) => {
    if (!window.confirm("Are you sure you want to delete this income?")) return;
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      fetchIncomes();
    } catch (error) {
      console.error("Error deleting income:", error);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  return (
    <DashBoardLayout activeMenu="Income">
      <div className="my-5 mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Income</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleDownloadExcel}
              className="add-btn flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer"
            >
              Download Excel
            </button>
            <button 
              onClick={() => setShowAddForm(true)}
              className="add-btn-fill flex items-center gap-2 px-4 py-2 rounded-lg text-white cursor-pointer"
            >
              <LuPlus /> Add Income
            </button>
          </div>
        </div>

        {showAddForm && (
          <div className="mb-8">
            <AddTransactionForm 
              type="income" 
              onCancel={() => setShowAddForm(false)} 
              onSubmit={handleAddIncome} 
            />
          </div>
        )}

        <div className="card">
          <div className="space-y-2">
            {incomeData.length > 0 ? (
              incomeData.map((income) => (
                <TransactionInfoCard
                  key={income._id}
                  title={income.source}
                  date={moment(income.date).format("DD MMM YYYY")}
                  amount={income.amount}
                  type="income"
                  onDelete={() => handleDeleteIncome(income._id)}
                />
              ))
            ) : (
              <p className="text-center py-10 text-text-main/60">No income records found.</p>
            )}
          </div>
        </div>
      </div>
    </DashBoardLayout>
  );
};

export default Income;