export const validateEmail =(email) => {
    const regex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

export const addThousandsSeperator = (num) => {
  if ( num == null || isNaN(num)) return "";
   const [integarPart,fractionalPart] =num.toString().split('.');
   const formattedIntegar = integarPart.replace(/\B(?=(\d{3})+(?!\d))/g,',');

return fractionalPart
?`${formattedIntegar}.${fractionalPart}`
:formattedIntegar;

}