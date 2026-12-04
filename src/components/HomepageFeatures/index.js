import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

const FeatureList = [
  {
    title: "Easy to Use",
    Svg: require("@site/static/img/undraw_website_setup.svg").default,
    description: (
      <>
        The Spanish Solutions Indexing Project was designed from scratch to be
        fast and easy to navigate, allowing quick access to the information you
        need.
      </>
    ),
  },
  {
    title: "Focus on What Matters",
    Svg: require("@site/static/img/undraw_online_information.svg").default,
    description: (
      <>
        Indexing Project lets you focus on your docs, and we&apos;ll do the
        chores. Go ahead and click on the top menu <code>docs</code> to access
        the information.
      </>
    ),
  },
  {
    title: "Powered by React",
    Svg: require("@site/static/img/undraw_react.svg").default,
    description: (
      <>
        Extend or customize your website layout by reusing React. The Spanish
        Solutions Indexing Project can be extended while reusing the same header
        and footer.
      </>
    ),
  },
];

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx("col col--4")}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
