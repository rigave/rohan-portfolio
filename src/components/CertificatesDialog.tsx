import { ExternalLink, X } from "lucide-react";
import { courses } from "../data/portfolio";
import { useModalDialog } from "../hooks/useModalDialog";

interface CertificatesDialogProps {
  onClose: () => void;
}

export default function CertificatesDialog({ onClose }: CertificatesDialogProps) {
  const dialogRef = useModalDialog(onClose);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog certificates-dialog"
      aria-labelledby="certificates-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="project-dialog__panel certificates-dialog__panel">
        <button
          type="button"
          className="icon-btn project-dialog__close"
          aria-label="Close certificates"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="certificates-dialog__body">
          <header className="certificates-dialog__head">
            <h2 id="certificates-dialog-title">Five Udemy certificates.</h2>
            <p className="certificates-dialog__lead">
              Completed courses with dates, hours and verification links.
            </p>
          </header>

          <ul className="certificates-list">
            {courses.map((course, index) => (
              <li key={course.credentialId} className="certificate">
                <img
                  className="certificate__img"
                  src={course.image}
                  alt={`${course.name} certificate`}
                  width={1200}
                  height={893}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
                />
                <div className="certificate__body">
                  <h3>{course.name}</h3>
                  <p className="certificate__meta">
                    {course.platform} · {course.date} · {course.hours} hours
                  </p>
                  <p className="certificate__id">Credential {course.credentialId}</p>
                  <a
                    className="text-link certificate__link"
                    href={course.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Verify on Udemy
                    <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
