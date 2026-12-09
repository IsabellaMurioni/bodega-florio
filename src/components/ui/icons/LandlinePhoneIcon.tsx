import Icon, { type IconProps } from './Icon';

/** Line corded desk phone (handset on a base), for contact cells. */
function LandlinePhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 8.5c0-2 4-3.5 9-3.5s9 1.5 9 3.5v1a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V8.2a14 14 0 0 0-9 0v1.3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M8.5 10.5 6 15.5V19a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3.5l-2.5-5" />
      <circle cx="12" cy="15.5" r="2" />
    </Icon>
  );
}

export default LandlinePhoneIcon;
