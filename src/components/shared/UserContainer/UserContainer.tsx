import { PropertyChanger } from '../PropertyChanger/PropertyChanger';
import { SaveButton } from '../SaveButton';

interface UserContainerProps {
  inputs: InputType[];
  onSave: () => void;
}

export const UserContainer: React.FC<UserContainerProps> = ({
  inputs,
  onSave,
}) => {
  return (
    <div className="userData__container">
      {inputs.map((input) => (
        <PropertyChanger key={input.id} input={input} />
      ))}

      <SaveButton onSubmit={onSave} />
    </div>
  );
};
