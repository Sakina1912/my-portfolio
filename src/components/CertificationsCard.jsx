import { TbCertificate } from "react-icons/tb";

// Same card style as the skill cards, listing certifications & training
function CertificationsCard({ certifications }) {
  return (
    <article className="card">
      <h3 className="text-accent text-xl font-semibold">Certifications</h3>
      <ul className="mt-4 space-y-4">
        {certifications.map((cert) => (
          <li key={cert.name} className="flex items-start">
            <TbCertificate
              className="text-lg text-icon mr-3 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-body">{cert.name}</p>
              <p className="text-sm text-muted">
                {cert.issuer} ·{" "}
                {cert.inProgress ? (
                  <span className="font-semibold text-accent">{cert.date}</span>
                ) : (
                  cert.date
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default CertificationsCard;
