import ArrowRightIcon from '@mui/icons-material/ArrowRight';
interface RecentProgressCardProps {
  project: string;
  manager: string;
  date: string;
  reminderTime: string;
  time: string;
  onSetReminder: () => void;
}

const MeetingCard = (props: RecentProgressCardProps) => {
  return (
    <div className="flex flex-col gap-2 border-1 border-primary-default p-4 rounded-lg">
      <div className="flex justify-between items-center">
        <h1 className="text-lg sm:text-xl font-medium text-[#212529]">Stand Up Meeting</h1>
        <button
          className={
            props.reminderTime
              ? 'text-[10px] font-medium bg-primary-dark text-white-default px-1 rounded-md whitespace-nowrap'
              : 'text-[10px] font-medium bg-primary-dark bg-opacity-10 text-primary-dark px-1 rounded-md whitespace-nowrap'
          }
          onClick={props.onSetReminder}
        >
          <span className="hidden sm:inline">
            {props.reminderTime ? `Reminded before ${props.reminderTime}` : 'Set Reminder'}
          </span>
          <span className="sm:hidden">{props.reminderTime ? `${props.reminderTime}` : 'Remind'}</span>
          <ArrowRightIcon />
        </button>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-14 text-[#939393] font-normal">Project Name</p>
        <p className="text-14 text-secondary-dark font-medium">{props.project}</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-14 text-[#939393] font-normal">Project Manager</p>
        <p className="text-14 text-secondary-dark font-medium">{props.manager}</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-14 text-[#939393] font-normal">Date</p>
        <p className="text-14 text-secondary-dark font-medium">{props.date}</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-14 text-[#939393] font-normal">Time</p>
        <p className="text-14 text-secondary-dark font-medium">{props.time}</p>
      </div>
    </div>
  );
};

export default MeetingCard;
