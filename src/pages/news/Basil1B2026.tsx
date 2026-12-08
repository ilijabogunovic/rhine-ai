import Layout from "@/components/layout/Layout";
import { CategoryTag } from "@/components/brand/Tags";
import { Link } from "react-router-dom";

const Basil1B2026 = () => {
  return (
    <Layout>
      <div className="wrap pb-[var(--section)] pt-10">
        <div>
          <Link to="/news" className="link t-1 mb-10 inline-block font-medium">
            &larr; Back to News
          </Link>

          <h1 className="t-4 font-semibold text-ink mb-6">
            Basil 1B: Building a Reasoning Diffusion Language Model with Resource-Efficient Training
          </h1>

          <div className="mb-8 mt-4">
            <CategoryTag type="Announcement" />
            <span className="t-1 ml-3 text-ink-soft">December 2026</span>
          </div>

          <div className="space-y-6">
            <p className="t-2 text-ink leading-relaxed">
              We release Basil 1B, Switzerland's first diffusion language model built for reasoning. Basil is a looped
              block uniform diffusion model with one billion parameters, trained from scratch at the Rhine AI Lab, University
              of Basel, with its own tokenizer.
            </p>
            <p className="t-2 text-ink leading-relaxed">
              Small language models are usually pre-trained on trillions of tokens. We trained Basil on 89 billion, at
              least 22 times fewer than any model we compared it with, and with about 6 to 400 times less compute. The
              whole run, from random weights to release, took about 1,900 GPU-hours, including about 410 for
              reinforcement learning.
            </p>
            <p className="t-2 text-ink leading-relaxed">
              On the full GSM8K, MATH-500, MBPP and HumanEval test sets, Basil averages 47 to 51%, level with Gemma-3-1B
              and well above Llama-3.2-1B and OLMo-2-1B. Because a diffusion model can commit several tokens in one
              forward pass, and Basil checks its own drafts with self-speculative decoding, it generates 1,185 tokens per
              second on one H200 in its recommended setting, and up to 1,459, faster than every other model we measured.
            </p>
            <p className="t-2 text-ink leading-relaxed">
              For more details, read the{" "}
              <a href="https://basil.rhinelab.ai" className="link">
                blog post
              </a>
              . Find the weights on{" "}
              <a href="https://huggingface.co/collections/Rhine-AI/basil" target="_blank" rel="noopener noreferrer" className="link">
                Hugging Face
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Basil1B2026;
