export const getCategoryColor = (category) => {
  const colors = {
    Housing: 'bg-blue-100 text-blue-800',
    Food: 'bg-green-100 text-green-800',
    Salary: 'bg-purple-100 text-purple-800',
    Utilities: 'bg-yellow-100 text-yellow-800',
    Health: 'bg-red-100 text-red-800',
    Investments: 'bg-emerald-100 text-emerald-800',
    Shopping: 'bg-pink-100 text-pink-800',
    'Side Hustle': 'bg-indigo-100 text-indigo-800',
  };
  
  return colors[category] || 'bg-gray-100 text-gray-800';
};
