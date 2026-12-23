export const Travel = ({ items }) => (
  <div className="travel">
    {items.map((item) => (
      <div key={item.title} className="travel-item">
        <h4 className="item-title">{item.title}</h4>
        <p className="item-text">{item.text}</p>
        {item.links?.length > 0 && (
          <div className="travel-links">
            {item.links.map((l) => (
              <a key={l.url} className="link-quiet" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);
