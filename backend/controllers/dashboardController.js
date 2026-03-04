import Income  from "../models/Income.js";
import Expense from "../models/Expense.js";
import { isValidObjectId, Types } from "mongoose";

//dashboard data    

export const getDashboardData  = async(req,res) => {
    try{
        const userId = req.user._id;

        console.log("Dashboard request for user:", userId);

        //fetch total income and expenses
         const totalIncome =await Income.aggregate([
            {$match: { userId: new Types.ObjectId(userId) }  },
            {$group: { _id:null,total:{$sum:"$amount"}  }  },

         ]);

         console.log("totalIncome",{totalIncome,userId:isValidObjectId(userId) });


    const totalExpense = await Expense.aggregate([
        {$match: { userId: new Types.ObjectId(userId) }  },
            {$group: { _id:null,total:{$sum:"$amount"}  }  },
    ])

   //get income transaction in the last 60 days 

   const last60DaysIncomeTransaction = await Income.find
   ({
    userId,
    date:{$gte: new Date(Date.now() - 60 * 24 * 60 * 60 *1000)},
   }).sort({date: -1 });


// get total income for last 60 days 

      const incomeLast60Days = last60DaysIncomeTransaction.reduce(
        (sum,transaction) => sum + transaction.amount,
        0
      );

      //get expense tracker in last 30 days 

      const last30DaysExpenseTransaction = await Expense.find({
      userId,
          date:{$gte: new Date(Date.now() - 30 * 24 * 60 * 60 *1000)},
   }).sort({date: -1 });
      const expensesLast30Days = last30DaysExpenseTransaction.reduce(
        (sum, transaction ) => sum + transaction.amount,
        0
      );

      //fetch last 5 transaction (income + expenses)

      const lastTransaction =[
        ...(await Income.find({ userId }).sort({date: - 1 }).limit(5)).map(
            (txn) => ({
                ...txn.toObject(),
              type:"income",  
            })
        ),
        ...(await Expense.find({ userId }).sort({date: - 1 }).limit(5)).map(
            (txn) => ({
                ...txn.toObject(),
              type:"expense",  
            })
        ),

      ].sort((a,b) => b.date - a.date );

      // final response

      res.json({
        totalBalance:
        (totalIncome[0]?.total || 0 ) - (totalExpense[0]?.total || 0 ),
        totalIncome: totalIncome[0]?.total || 0,
        totalExpenses: totalExpense[0]?.total || 0,
        last30DaysExpenses:{
            total: expensesLast30Days,
            transactions: last30DaysExpenseTransaction,
          },
          last60DaysIncome:{
            total: incomeLast60Days,
            transactions: last60DaysIncomeTransaction,
          },
          recentTransactions: lastTransaction,
      });
   } catch (error){
    res.status(500).json({message:"server error", error })
   }
}
