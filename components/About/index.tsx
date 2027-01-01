import InView from "@/components/InView";
import styles from "./styles.module.css";

const facts = [
  { label: "Building", text: "In-app engagement infrastructure @ social.plus" },
  { label: "Spoke about", text: "Product engineering in the age of AI @ VarCamp" },
  { label: "Playing", text: "Badminton & Chess" },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <h2 className={styles.title}>
        Nice to meet{" "}
        <InView className={styles.lastWord}>
          you
          <span className={styles.dot} />
        </InView>
      </h2>

      <dl className={styles.facts}>
        {facts.map(({ label, text }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.bio}>
        <p className={styles.lead}>
          I’m a Senior Product Engineer based in Thailand with 5+ years of professional experience.
        </p>
        <div className={styles.story}>
          <p>
            I possess a proven track record in designing, developing and taking ownership of SaaS
            products using cutting-edge technologies and frameworks, consistently delivering
            high-quality solutions with consideration for{" "}
            <InView className={styles.underlined}>Accessibility</InView>, <b>Performance</b> and{" "}
            <b>User Experience</b>. I have expertise in working closely with stakeholders across
            multiple teams to develop business features and ensure the timely delivery of project milestones.
          </p>
          <p>
            Outside work I contribute to the community, write blog posts and speak at tech events.
          </p>
        </div>
      </div>
    </section>
  );
}
