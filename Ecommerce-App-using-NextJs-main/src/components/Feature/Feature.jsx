"use client";

import Image from "next/image";
import "./Feature.css";

import featureData from "@/data/featureData";

export default function Feature() {
  return (
    <section className="feature">
      <div className="container container-240">
        <div className="feature-inside">
          {featureData.map((item) => (
            <div className="feature-block text-center" key={item.id}>
              <div className="feature-block-img">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={70}
                  height={70}
                  className="feature-image"
                />
              </div>

              <div className="feature-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
