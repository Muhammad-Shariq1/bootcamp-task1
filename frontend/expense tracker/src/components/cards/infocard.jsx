import React from 'react'

const InfoCard = ({
  icon,
  label,
  value,
  color,
}) => {
  return (
    <div className='flex gap-6 bg-card-bg p-6 rounded-2xl shadow-sm shadow-slate-200 border border-slate-200' >
        <div className={ `w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-md`} >
            {icon}
        </div>
        <div>
          <h6 className='text-sm text-text-main mb-1 uppercase font-medium' >{label}</h6>
          <span className='text-[22px] font-bold text-text-bold'>${value}</span>
        </div>
    </div>
  )
}

export default InfoCard
