interface FieldErrorProps {
  id?: string;
  message?: string;
}

export default function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-ui-sm text-event-open-day">
      {message}
    </p>
  );
}
