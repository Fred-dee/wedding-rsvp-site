import {Star} from "@/components/Ornaments";

export const Schedule = ({ items }) => (
  <ol className="timeline">
    {items.map((item, i) => (
      <li key={i} className="timeline-item">
        <Star className="timeline-star" size={15} />
        <p className="timeline-time">{item.time}</p>
        <h4 className="item-title">{item.title}</h4>
        {item.text && <p className="item-text">{item.text}</p>}
      </li>
    ))}
  </ol>
);
