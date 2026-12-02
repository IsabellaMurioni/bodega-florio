import Icon, { type IconProps } from '@/components/ui/icons/Icon';
import type { ContactReason } from '@/types';

// Stroke paths per contact reason: pin, bottle.
const paths: Record<ContactReason['id'], string[]> = {
  turismo: [
    'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z',
    'M14.3 10a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0z',
  ],
  minorista: ['M10 2h4M10.5 2v4.5L8.5 10v11h7V10l-2-3.5V2', 'M8.5 14h7'],
};

/** Small stroke icon for a contact reason. */
function ReasonIcon({ reason, ...props }: IconProps & { reason: ContactReason['id'] }) {
  return (
    <Icon {...props}>
      {paths[reason].map((d) => (
        <path key={d} d={d} />
      ))}
    </Icon>
  );
}

export default ReasonIcon;
