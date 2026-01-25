import { useRef, useEffect } from "react";
import styles from "./ModalService.module.css";
import { closeIcon } from "./icon";

interface ModalServicesProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile?: boolean;
}

export default function ModalServices({
  isOpen,
  onClose,
  isMobile,
}: ModalServicesProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const serviceItemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        serviceItemRef.current &&
        !serviceItemRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    dialog.addEventListener("click", handleClickOutside);
    return () => {
      dialog.removeEventListener("click", handleClickOutside);
    };
  }, [onClose]);

  return (
    <dialog className={styles.modal} ref={dialogRef}>
      {isMobile ? (
        <div onClick={onClose} className={styles.closeButton}>
          {closeIcon}
        </div>
      ) : (
        <div className={styles.closeButton} onClick={onClose}>
          Close
        </div>
      )}

      <div className={styles.container}>
        <h1 className={styles.title}>All Services</h1>
        <div className={styles.servicesGrid} ref={serviceItemRef}>
          {services.map(({ title, image, description }) => (
            <div key={image} className={styles.serviceItemContainer}>
              <div
                key={title}
                className={styles.serviceItemImage}
                style={{ backgroundImage: `url(${image})` }}
              ></div>
              <div className={styles.serviceItemInfo}>
                <span className={styles.serviceItemDescription}>
                  {description}
                </span>
                <h2 className={styles.serviceItemTitle}>{title}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}

interface Service {
  title: string;
  image: string;
  description?: string;
}

const services: Service[] = [
  {
    title: "Nano Plasma",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Freckles Removal",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Moles Removal",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Skin Tags Removal",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Tattoo Removal",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Laser Hair Removal",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Facelift",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Liposonix",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Scar Treatments",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Chemical Peels",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Hyperpigmentation Treatment",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Pigmentation Treatment",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Brightening Intimate Areas",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Skin Rejuvenation",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
  {
    title: "Lips Rejuvenation",
    image: "https://trubeautykey.com/images/image-example.jpg",
    description:
      "Drawing inspiration from the art of relaxation and modern self-care, Siz Spa offers a comprehensive range",
  },
];
