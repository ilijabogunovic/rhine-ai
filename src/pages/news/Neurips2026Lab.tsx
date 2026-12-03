import Layout from "@/components/layout/Layout";
import { CategoryTag } from "@/components/brand/Tags";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Neurips2026Lab = () => {
  return (
    <Layout>
      <div className="wrap pb-[var(--section)] pt-10">
        <div>
          <Link to="/news" className="link t-1 mb-10 inline-flex items-center font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to News
          </Link>

          <div className="mb-10">
            <h1 className="t-4 font-semibold text-ink mb-2">
              Rhine AI Lab at NeurIPS 2026 🇦🇺 🇫🇷
            </h1>
            <p className="t-1 mt-4 text-ink-soft">December 2026 <CategoryTag type="Conference" className="ml-2" /></p>
          </div>

          <div className="mb-10">
            <p className="font-body text-ink leading-relaxed text-lg">
              Rhine AI Lab will be at NeurIPS 2026 in the Sydney and Paris venues, with five main-conference and
              five workshop papers, including a spotlight talk at the Continual World Models workshop. The accepted works
              span diffusion language models, LLM post-training and alignment, planning benchmarks, curriculum learning,
              and multi-agent world models.
            </p>
            <p className="font-body text-ink leading-relaxed text-lg mt-4">
              If you are attending NeurIPS, come find us at our posters and talks to discuss the papers, exchange ideas,
              and say hello. We are also hiring PhD students and postdocs in{" "}
              <Link to="/news/phd-postdoc-diffusion-llm-2026" className="link">
                post-training of diffusion language models
              </Link>{" "}
              and{" "}
              <Link to="/news/phd-postdoc-recursive-self-improvement-2026" className="link">
                recursive self-improvement
              </Link>
              .
            </p>
            <img
              src="/news/RhineAI_NeurIPS2026.png"
              alt="Rhine AI Lab papers at NeurIPS 2026: five main-conference papers and five workshop papers in Sydney (December 9–12) and Paris (December 9–12), with session times and poster numbers"
              width={1600}
              height={900}
              className="w-full h-auto mt-8"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Neurips2026Lab;
