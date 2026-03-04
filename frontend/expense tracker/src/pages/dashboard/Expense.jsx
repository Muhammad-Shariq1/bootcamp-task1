import React, { useEffect, useState } from 'react';
import DashBoardLayout from '../../components/layouts/DashboardLayout';
import TransactionInfoCard from '../../components/cards/TransactionInfoCard';
import AddTransactionForm from '../../components/Dashoard/AddTransactionForm';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import moment from 'moment';
import { LuPlus } from 'react-icons/lu';

const Expense = () => {
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchExpenses = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE);
      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (formData) => {
    try {
      const response = await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        ...formData,
        amount: Number(formData.amount)
      });
      if (response.data) {
        setShowAddForm(false);
        fetchExpenses();
      }
    } catch (error) {
      console.error("Error adding expense:", error);
      alert(error.response?.data?.message || "Failed to add expense");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXPENSE, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'expense_details.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Error downloading excel:", error);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <DashBoardLayout activeMenu="Expense">
      <div className="my-5 mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Expense</h1>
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
              <LuPlus /> Add Expense
            </button>
          </div>
        </div>

        {showAddForm && (
          <div className="mb-8">
            <AddTransactionForm 
              type="expense" 
              onCancel={() => setShowAddForm(false)} 
              onSubmit={handleAddExpense} 
            />
          </div>
        )}

        <div className="card">
          <div className="space-y-2">
            {expenseData.length > 0 ? (
              expenseData.map((expense) => (
                <TransactionInfoCard
                  key={expense._id}
                  title={expense.category}
                  date={moment(expense.date).format("DD MMM YYYY")}
                  amount={expense.amount}
                  type="expense"
                  onDelete={() => handleDeleteExpense(expense._id)}
                />
              ))
            ) : (
              <p className="text-center py-10 text-text-main/60">No expense records found.</p>
            )}
          </div>
        </div>
      </div>
    </DashBoardLayout>
  );
};

export default Expense;