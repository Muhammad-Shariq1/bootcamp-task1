import React, { useState } from 'react';
import Input from '../inputs/Input';
import { LuX } from 'react-icons/lu';
import EmojiPicker from 'emoji-picker-react';

const AddTransactionForm = ({ type, onCancel, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: '',
    icon: '',
  });
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.date) {
        alert("Please fill all required fields");
        return;
    }

    const { title, amount, date, category } = formData;

    const dataToSubmit = {
      amount,
      date,
      icon: formData.icon || "",
    };

    if (type === "income") {
      dataToSubmit.source = title;
    } else {
      dataToSubmit.category = category || title;
    }

    onSubmit(dataToSubmit);
  };

  return (
    <div className='bg-card-bg p-6 rounded-2xl border border-slate-700/50 shadow-2xl relative backdrop-blur-md'>
      <button 
        onClick={onCancel} 
        className='absolute top-4 right-4 text-text-muted hover:text-text-main transition-colors cursor-pointer'
      >
        <LuX size={20} />
      </button>

      <h2 className='text-lg font-semibold mb-4 capitalize'>Add {type}</h2>

      <form onSubmit={handleSubmit}>
        <div className='flex justify-center mb-6'>
          <div className='relative'>
             <button
              type="button"
              className='w-16 h-16 flex items-center justify-center bg-slate-100 border-2 border-slate-200 rounded-full text-3xl hover:bg-slate-200 transition-colors cursor-pointer'
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
             >
                {formData.icon || "📂"}
             </button>

             {showEmojiPicker && (
               <div className='absolute z-50 top-20 left-1/2 -translate-x-1/2'>
                 <EmojiPicker 
                    onEmojiClick={(emojiData) => {
                      setFormData(prev => ({ ...prev, icon: emojiData.emoji }));
                      setShowEmojiPicker(false);
                    }}
                 />
               </div>
             )}
             <p className='text-[10px] text-text-muted text-center mt-2'>Select Icon</p>
          </div>
        </div>

        <div className='mb-3'>
            <label className='text-[13px] text-text-main mb-1 block'>
              {type === "income" ? "Source" : "Category"}
            </label>
            <input
                type="text"
                name="title"
                placeholder={type === "income" ? "Salary, Freelance, etc." : "Food, Rent, etc."}
                className="input-box !bg-slate-50 !border-slate-200 !text-text-bold focus:!border-primary transition-all"
                value={formData.title}
                onChange={handleChange}
            />
        </div>

        <div className='mb-3'>
             <label className='text-[13px] text-text-main mb-1 block'>Amount</label>
             <input
                type="number"
                name="amount"
                placeholder="0.00"
                className="input-box !bg-slate-50 !border-slate-200 !text-text-bold focus:!border-primary transition-all"
                value={formData.amount}
                onChange={handleChange}
            />
        </div>

        <div className='mb-3'>
             <label className='text-[13px] text-text-main mb-1 block'>Date</label>
             <input
                type="date"
                name="date"
                className="input-box !bg-slate-50 !border-slate-200 !text-text-bold focus:!border-primary transition-all"
                value={formData.date}
                onChange={handleChange}
            />
        </div>

        <button type="submit" className="btn-primary mt-4">
          Add {type}
        </button>
      </form>
    </div>
  );
};

export default AddTransactionForm;
