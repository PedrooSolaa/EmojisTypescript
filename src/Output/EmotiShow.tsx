import "../App.css";

type Emoti = {
  id: number;
  symbol: string;
  name: string;
  meaning: string;
};

type EmotiShowProps = {
  emoti: Emoti;
};

export default function EmotiShow({ emoti }: EmotiShowProps) {
  return (
    <div className="emotis-show">
      {emoti.id === 0 ? (
        <div>
          <h2>Selecciona un emoticono</h2>
          <p>Haz clic en cualquier emoji para ver su significado</p>
        </div>
      ) : (
        <div>
          <h2>{emoti.name}</h2>
          <p>{emoti.symbol}</p>
          <p>{emoti.meaning}</p>
        </div>
      )}
    </div>
  );
}
