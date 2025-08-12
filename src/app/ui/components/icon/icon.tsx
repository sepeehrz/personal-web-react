import {DynamicIcon} from 'lucide-react/dynamic';

type DynamicIconProps = React.ComponentProps<typeof DynamicIcon>;
type IconName = DynamicIconProps['name'];

interface IProps {
  icon: IconName;
  size?: number;
  color?: string;
  className?: string;
  onClick?: () => void;
}

function Icons({icon, color, size, className, onClick}: IProps) {
  return (
    <div className={className}>
      <DynamicIcon name={icon} color={color} size={size} onClick={onClick} />
    </div>
  );
}
Icons.defaultProps = {
  size: 24
};

export default Icons;
