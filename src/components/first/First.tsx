import React from "react";
import "./First.css";
import bowl1 from "../../assets/bowl1.png";
import bowl2 from "../../assets/bowl2.png";
import paypal from "../../assets/paypal.png";
import visa from "../../assets/visa.png";
import master from "../../assets/master.png";
import gpay from "../../assets/gpay.png";
import apay from "../../assets/apay.png";

const WhyDifferent: React.FC = () => {
  return (
    <section className="why-different">
      <h2 className="why-title">
        What makes us different <br /> makes them stronger
      </h2>

      <div className="why-content">
        <div className="why-left">
          <div className="why-item">
            <div className="why-icon green">🍗</div>
            <div>
              <h3>Real Food</h3>
              <p>Wholesome recipes for dogs with real meat and veggies.</p>
            </div>
          </div>

          <div className="why-item">
            <div className="why-icon yellow">⭐</div>
            <div>
              <h3>Premium Ingredient</h3>
              <p>Elevating pet care with unmatched safety and quality.</p>
            </div>
          </div>
        </div>

        <div className="why-center">
          <div className="split-bowl">
            <img src={bowl1} alt="Fresh food" className="bowl bowl-left" />
            <img src={bowl2} alt="Kibble food" className="bowl bowl-right" />
          </div>
        </div>

        <div className="why-right">
          <div className="why-item">
            <div className="why-icon teal">🥦</div>
            <div>
              <h3>Made Fresh</h3>
              <p>
                We prioritize maintaining the integrity of whole foods and
                nutrition.
              </p>
            </div>
          </div>

          <div className="why-item">
            <div className="why-icon pink">🩺</div>
            <div>
              <h3>Vet Developed</h3>
              <p>
                We raise the bar for dog nutrition, surpassing industry
                expectations.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="why-footer">
        <button className="why-button">
          Get your dog’s healthy meal today!
        </button>
        <div className="footer-bottom">
          <p className="guarantee">🛡️ 30-day money back guarantee</p>
          <div className="payments">
            <img src={paypal} alt="PayPal" />
            <img src={visa} alt="Visa" />
            <img src={master} alt="MasterCard" />
            <img src={apay} alt="Apple Pay" />
            <img src={gpay} alt="GPay" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDifferent;
