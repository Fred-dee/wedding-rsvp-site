import {Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger} from "@/components/ui/dialog";
import {Schedule} from "@/components/Schedule";
import {Travel} from "@/components/Travel";

const Part = ({ title, children }) => (
  <section className="dialog-part">
    <h3 className="dialog-heading">{title}</h3>
    {children}
  </section>
);

export const EventDetails = ({ ev, open, onOpenChange }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogTrigger asChild>
      <button type="button" className="link-quiet" aria-label={`More details about ${ev.label}`} data-testid={`details-${ev.key}-more`}>
        More details
      </button>
    </DialogTrigger>
    <DialogContent className="event-dialog" data-testid={`dialog-${ev.key}`}>
      <div className="dialog-scroll">
        <p className="card-note">{ev.note}</p>
        <DialogTitle className="card-title">{ev.label}</DialogTitle>
        <DialogDescription className="item-text">{ev.venue}</DialogDescription>
        {ev.schedule?.length > 0 && <Part title="The Day"><Schedule items={ev.schedule} /></Part>}
        {ev.travel?.length > 0 && <Part title="Travel & Stay"><Travel items={ev.travel} /></Part>}
      </div>
    </DialogContent>
  </Dialog>
);
