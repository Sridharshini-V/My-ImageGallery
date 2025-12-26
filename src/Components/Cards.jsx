import React from 'react';


const Cards = ({students}) => {

  
  return (
    <>
      <section>
        <div className="Cards">
          {students.map((s, i) => (
            <div className="Card" key={i}>
              <img src={s.img} alt={s.name} />
              <h1>{s.name}</h1>
              <p>{s.des}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Cards;
