import { FC,useState, ChangeEvent } from 'react';

// Define a type for your options
type MealPlanProps = {
    mealPlan: string;
    setMealPlan: (mealPlan: string) => void;
  };

// Define a type for your options
type Option = {
  value: string;
  label: string;
};

const MealPlanDropdown: FC<MealPlanProps> = ({ mealPlan, setMealPlan }) => {
  // Define your options
  const options: Option[] = [
    { value: 'RO', label: 'Room Only' },
    { value: 'BB', label: 'Bed and Breakfast' },
    { value: 'HB', label: 'Half Board' },
    { value: 'AI', label: 'All Inclusive' },
    // Add more options here
  ];

  // useState to hold the selected value
  const [selectedOption, setSelectedOption] = useState<string>(options[0].value);

  // Handle change event
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
    setMealPlan(event.target.value);
    console.log(mealPlan);
  };

  return (
    <select value={selectedOption} onChange={handleChange}>
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default MealPlanDropdown;