declare module 'react-big-calendar' {
  const Calendar: any;
  const momentLocalizer: any;
  const Views: any;
  const ToolbarProps: any;

  export const momentLocalizer;
  export const Calendar;
  export const Views;
  export type ToolbarProps = {
    label: string;
    onNavigate: (action: string) => void;
    onView: (view: string) => void;
  };
}
