import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import DisplayTitle from '@/components/ui/DisplayTitle';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { contactReasons } from '@/data/contact';
import { formReasons, type FormReasonId } from '@/data/contactForm';
import { buildContactMessage, buildWhatsAppUrl } from '@/services/whatsapp';
import styles from './WhatsAppForm.module.css';

const today = () => new Date().toISOString().slice(0, 10);

/** "2026-12-24" -> "24/12/2026", for the WhatsApp text. */
const formatDate = (iso: string) => iso.split('-').reverse().join('/');

type Errors = { name?: string };

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  );
}

function WhatsAppForm({ initialReason }: { initialReason: FormReasonId }) {
  const [reason, setReason] = useState<FormReasonId>(initialReason);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [people, setPeople] = useState('');
  const [place, setPlace] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement>(null);

  const isVisit = reason === 'visita' || reason === 'restaurante';

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setErrors({ name: 'Contanos tu nombre.' });
      nameRef.current?.focus();
      return;
    }
    setErrors({});

    const selected = formReasons.find((item) => item.id === reason);
    const target = contactReasons.find((item) => item.id === selected?.channel);
    if (!selected || !target) return;

    // Only the fields that belong to the chosen reason, and only if filled.
    const details: [string, string][] = isVisit
      ? [
          ['Fecha tentativa', date ? formatDate(date) : ''],
          ['Personas', people.trim()],
        ]
      : [['Localidad y provincia', place.trim()]];

    const text = buildContactMessage(selected.label, name.trim(), details, message.trim());
    window.open(buildWhatsAppUrl(target.whatsapp, text), '_blank', 'noopener');
  };

  return (
    <section className={styles.section} aria-labelledby="whatsapp-title">
      <Reveal className={`container ${styles.inner}`}>
        <DisplayTitle fill id="whatsapp-title" size="m" align="center" className={styles.title}>
          Escribinos por WhatsApp
        </DisplayTitle>
        <p className={styles.lead}>Te respondemos directo por WhatsApp, a la brevedad.</p>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <fieldset className={styles.reasons}>
            <legend className={styles.label}>¿Por qué nos escribís?</legend>
            <div className={styles.segmented}>
              {formReasons.map(({ id, label }) => (
                <label key={id} className={styles.segment}>
                  <input
                    type="radio"
                    name="motivo"
                    value={id}
                    checked={reason === id}
                    onChange={() => setReason(id)}
                    className={styles.radio}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={styles.field}>
            <label htmlFor="contacto-nombre" className={styles.label}>
              Tu nombre
            </label>
            <input
              ref={nameRef}
              id="contacto-nombre"
              type="text"
              autoComplete="name"
              placeholder="Nombre y apellido"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors({});
              }}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'contacto-nombre-error' : undefined}
              className={styles.input}
            />
            {errors.name && (
              <p id="contacto-nombre-error" className={styles.error}>
                {errors.name}
              </p>
            )}
          </div>

          {isVisit && (
            <div className={styles.row}>
              <Field id="contacto-fecha" label="Fecha tentativa">
                <input
                  id="contacto-fecha"
                  type="date"
                  min={today()}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className={styles.input}
                />
              </Field>
              <Field id="contacto-personas" label="Cantidad de personas">
                <input
                  id="contacto-personas"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  placeholder="Ej.: 4"
                  value={people}
                  onChange={(event) => setPeople(event.target.value)}
                  className={styles.input}
                />
              </Field>
            </div>
          )}

          {reason === 'compras' && (
            <Field id="contacto-localidad" label="Localidad y provincia">
              <input
                id="contacto-localidad"
                type="text"
                autoComplete="address-level2"
                placeholder="Para cotizar el envío"
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                className={styles.input}
              />
            </Field>
          )}

          <Field id="contacto-mensaje" label="Tu mensaje (opcional)">
            <textarea
              id="contacto-mensaje"
              rows={5}
              placeholder="Contanos un poco más"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={`${styles.input} ${styles.textarea}`}
            />
          </Field>

          <div className={styles.submit}>
            <Button type="submit">
              <WhatsAppIcon size={18} />
              Enviar por WhatsApp
            </Button>
          </div>
        </form>
      </Reveal>
    </section>
  );
}

export default WhatsAppForm;
