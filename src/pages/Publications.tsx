import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PDFThumbnail from "@/components/PDFThumbnail";
import PageHeader from "@/components/brand/PageHeader";
import PaperActions from "@/components/brand/PaperActions";
import Reveal from "@/components/brand/Reveal";
import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Minus, Plus } from "lucide-react";

// Mapping of author names to their profile routes
const authorRoutes: Record<string, string> = {
  "Ilija Bogunovic": "/team/ilija-bogunovic",
  "Andrea Miele": "/team/andrea-miele",
  "William Bankes": "/team/william-bankes",
  "Shyam Sundhar Ramesh": "/team/shyam-sundhar-ramesh",
  "Xiaohang Tang": "/team/xiaohang-tang",
  "Theodore Brown": "/team/theo-brown",
  "Theo Brown": "/team/theo-brown",
  "Seong Ho": "/team/seong-ho",
  "Seongho Son": "/team/seong-ho",
  "Zhe Wang": "/team/zhe-wang",
  "Ahmet Hamdi Güzel": "/team/ahmet-h-guzel",
  "Ahmet H. Güzel": "/team/ahmet-h-guzel",
  "Ahmet H. Guzel": "/team/ahmet-h-guzel",
  "Abdelhamid Ezzerg": "/team/abdelhamid-ezzerg",
  "Sangwoong Yoon": "/team/sangwoong-yoon",
  "Robin Faro": "/team/robin-faro",
  "Antonio Lopardo": "/team/antonio-lopardo"
};

// Function to render author names with clickable links for team members
const renderAuthors = (authors: string) => {
  const authorList = authors.split(',').map(author => author.trim());
  
  return authorList.map((author, index) => {
    const route = authorRoutes[author];
    const isLast = index === authorList.length - 1;
    const separator = isLast ? '' : ', ';
    
    if (route) {
      return (
        <span key={index}>
          <Link 
            to={route}
            className="link"
          >
            {author}
          </Link>
          {separator}
        </span>
      );
    } else {
      return (
        <span key={index}>
          {author}{separator}
        </span>
      );
    }
  });
};

export const publications = [
  {
    year: "2026",
    title: "Bench the Weights: Can AI Agents Debug Neural Networks?",
    authors: "Robin Faro, Antonio Lopardo, Andrea Miele, Aurelien Lucchi, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2611.37936",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2611.37936",
    pdfFile: "/papers/2611.37936.pdf",
    githubLink: "https://github.com/Rhine-AI-Lab/BenchTheWeights",
    blogLink: "/blog/bench-the-weights/",
    websiteLink: "https://benchtheweights.com",
    abstract: "Weight-space programming, the ability to read a network's weights and edit them directly without gradients, is an emerging capability of coding agents. We introduce Bench the Weights, a benchmark that tests whether AI agents can debug neural networks in weight space. Each of its 42 problems is a public pretrained network, from seven domains and with up to 230 million parameters, in which a bug-injection agent has placed two or three targeted bugs. The bugs touch at most 3% of the weights, are hard to spot, resist simple workarounds and can be reversed exactly. A solver agent receives the modified network with 25 minutes and 50 forward passes on a CPU, no gradients and no indication that anything has been changed, and we score the share of the lost performance it recovers on a hidden test split. Across 19 frontier models running in their providers' harnesses, the best agent, GPT-6.2 Astra in Codex, recovers 80% on average and solves 30 to 31 of the 42 problems, with at least 75% recovery, while most models recover between 10% and 38%. Trajectory analysis shows that agents usually locate the bugs but often undo correct edits that do not yet improve the score. Performance increases with more time, from 25% to 83% for Gemini 4 Neon at two hours, and has improved quickly across model releases.",
  },
  {
    year: "2026",
    title: "Spherical Brownian Diffusion for Language Modeling",
    authors: "Andrea Miele, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2610.35101",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2610.35101",
    pdfFile: "/papers/2610.35101.pdf",
    abstract: "Continuous diffusion language models involve two coupled design choices: how to corrupt continuous token representations and how to invert that corruption at generation time. Recent work has explored language generation on the unit sphere through geodesic and von Mises--Fisher (vMF) paths, raising the question of which forward process to use on this geometry and how much that choice matters relative to inference. We introduce Spherical Brownian Diffusion, using Brownian motion as the canonical isotropic diffusion on the sphere. Its heat semigroup provides a principled forward process, an additive dimension-free noise clock, and an exact ancestral bridge, while a clean-token posterior learned with cross-entropy supports multiple samplers. To separate corruption from inference, we derive high-dimensional approximation rates between Brownian and moment-matched vMF corruption and use this relationship for controlled substitutions. On Sudoku, Brownian and moment-matched vMF give nearly identical results across four samplers and five budgets under otherwise identical settings. In contrast, with the corruption process fixed, sampler choice produces a 25.0-point spread at a sampler budget of 180 calls. Using the ancestral bridge, we split this gain into a memory effect from re-noising the state, present on Sudoku and GSM8K, and a token-selection effect on GSM8K and largest at small budgets. Across reasoning tasks, categorical refinement improves performance, whereas unconditional text generation benefits from stochastic updates that preserve diversity.",
  },
  {
    year: "2026",
    title: "Frontier Learning: Training LLM Reasoners at the Edge of Capability",
    authors: "Robin Faro, Shyam Sundhar Ramesh, Ilija Bogunovic, Aurelien Lucchi",
    venue: "arXiv preprint arXiv:2609.35426",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2609.35426",
    pdfFile: "/papers/2609.35426.pdf",
    abstract: "Reinforcement Learning-based post-training of Large Language Models (LLM) has been successfully applied to improve their reasoning capabilities. Existing pipelines primarily finetune LLMs on a fixed pool of problems specified prior to training using the GRPO loss. This is fundamentally limiting, as learning signal arises only when policy rollouts mix successes and failures, causing the useful portion of any fixed pool to quickly become stale as the model improves. To address this, we propose frontier learning, an open-ended post-training approach in which procedural generators are used online to continually produce informative training problems. It treats the generator's task-specific parameters as a search space and uses a regret signal to prioritize and explore frontier difficulty levels in order to focus training at the edge of the model's evolving reasoning capabilities. Across several reasoning tasks and model families, our approach consistently achieves higher relative gains over fixed-pool baselines, demonstrating that effective post-training requires not only selecting useful problems, but continually generating them at the edge of capability.",
  },
  {
    year: "2026",
    title: "Temporal Self-Distillation: Faster Inference in Discrete Diffusion Language Models",
    authors: "Shijian Xu, Andrea Miele, Metod Jazbec, Volker Roth, Eric Nalisnick, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2609.15177",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2609.15177",
    pdfFile: "/papers/2609.15177.pdf",
    abstract: "Diffusion language models promise fast inference by generating multiple tokens in parallel, but aggressive parallel decoding can substantially degrade performance. We introduce Temporal Self-Distillation (TSD), an on-policy method that distills predictions across denoising timesteps, encouraging earlier predictions to anticipate the model's eventual output. TSD requires no offline teacher generation and applies to both base and post-trained policies. Across mathematics, planning, and code benchmarks, it improves the speed-quality frontier and achieves speedups competitive with offline distillation while avoiding a complex two-stage pipeline.",
  },
  {
    year: "2026",
    title: "Overton Pluralistic Reinforcement Learning for Large Language Models",
    authors: "Yu Fu, Seongho Son, Ilija Bogunovic",
    venue: "Conference on Language Modeling (COLM)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2602.20759",
    pdfFile: "https://arxiv.org/pdf/2602.20759.pdf",
    abstract: "Existing alignment paradigms remain limited in capturing the pluralistic nature of human values. Overton Pluralism addresses this gap by generating responses with diverse perspectives from a single query. This paper introduces OP-GRPO (Overton Pluralistic Group Relative Policy Optimization), a reinforcement learning framework for implicit Overton Pluralism that enables a single large language model to produce pluralistic responses without explicit prompting or modular orchestration. Our workflow consists of two main steps. First, similarity estimator training fine-tunes a Sentence Transformer for Overton Pluralism tasks to provide more accurate coverage evaluation of generated responses. Second, OP-GRPO training incorporates this similarity estimator into a dual-reward system designed to ensure both broad coverage of genuine human perspectives and the uniqueness of each perspective, thereby promoting diversity. Empirical results demonstrate a \"small models, big perspective coverage\" effect. The trained Qwen2.5-3B-Instruct model surpasses a 20B GPT-OSS baseline with a 37.4 percent relative accuracy gain on a Natural Language Inference benchmark, and also outperforms a modular architecture baseline with a 19.1 percent relative improvement. Additional evaluations using GPT-4.1 as a large language model judge further confirm the robustness of the approach.",
  },
  {
    year: "2026",
    title: "Meta-Learning Preferences for Multilingual LLM Alignment",
    authors: "Jiaying Lin, Seongho Son, Nam Phuong Tran, Long Tran-thanh, Ilija Bogunovic, Debmalya Mandal",
    venue: "arXiv preprint arXiv:2607.13315",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2607.13315",
    pdfFile: "/papers/2607.13315.pdf",
    abstract: "We propose a meta-learning framework for reinforcement learning from human feedback and direct preference optimization that transfers preference knowledge across languages. The method learns an initialization that adapts to low-resource target languages with minimal preference data, with theoretical guarantees and empirical gains across multilingual benchmarks.",
  },
  {
    year: "2026",
    title: "SWE-Router: Routing in Multi-turn Agentic Software Engineering Tasks",
    authors: "Seongho Son, Sangwoong Yoon, Jiahua Tang, Shuhan Wang, Lorenz Wolf, Ilija Bogunovic",
    venue: "Deep Learning for Code Workshop, ICML 2026",
    type: "Workshop Paper",
    arxivLink: "https://arxiv.org/abs/2607.00053",
    pdfFile: "/papers/2607.00053.pdf",
    abstract: "SWE-Router uses a few exploratory turns from a cheap model to inspect a partial agent trajectory before deciding whether to continue cheaply or escalate to a stronger model. The approach improves cost efficiency on multi-turn software engineering tasks while retaining most of the stronger model's performance.",
  },
  {
    year: "2026",
    title: "Re-evaluating Confidence Remasking in Masked Diffusion Language Models",
    authors: "Stipe Frkovic, Metod Jazbec, Dan Zhang, Christian A. Naesseth, Ilija Bogunovic, Eric Nalisnick",
    venue: "arXiv preprint arXiv:2606.12232",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2606.12232",
    pdfFile: "/papers/2606.12232.pdf",
    abstract: "We revisit confidence-based remasking for masked diffusion language models and find that, under standard decoding settings, it provides little benefit over confidence-based unmasking alone. Under non-greedy decoding, remasking can mitigate some stochastic errors but also worsens diversity collapse, showing that its benefits are highly setting-dependent.",
  },
  {
    year: "2026",
    title: "GDSD: Reinforcement Learning as Guided Denoiser Self-Distillation for Diffusion Language Models",
    authors: "Xiaohang Tang, Keyue Jiang, Che Liu, Qifang Zhao, Xiaoxiao Xu, Sangwoong Yoon, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2605.29398",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2605.29398",
    pdfFile: "https://arxiv.org/pdf/2605.29398.pdf",
    abstract: "Reinforcement learning (RL) can improve the denoiser policy of diffusion large language models (dLLMs), but is hindered by intractable policy likelihoods. ELBO-based methods are efficient and aligned with pre-training, yet introduce bias through training–inference mismatch that can degrade performance. We propose Guided Denoiser Self-Distillation (GDSD), which distills the denoiser from an advantage-guided self-teacher derived from the closed-form optimum of reverse-KL regularized RL. On planning, math, and coding benchmarks with LLaDA-8B and Dream-7B, GDSD consistently outperforms prior ELBO-based methods with more stable training dynamics, achieving test-accuracy improvements of up to +19.6%.",
    githubLink: "https://github.com/GaryBall/GDSD",
    blogLink: "https://rhine-ai-lab.github.io/diffusion_reasoning/",
    huggingFaceLink: "https://huggingface.co/papers/2605.29398",
  },
  {
    year: "2026",
    title: "PROWL: Prioritized Regret-Driven Optimization for World Model Learning",
    authors: "Ahmet H. Güzel, Jenny Seidenschwarz, Benjamin Graham, Jonathan Sadeghi, Jeffrey Hawke, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2605.18803",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2605.18803",
    pdfFile: "/papers/2605.18803.pdf",
    abstract: "PROWL trains a policy to expose high-error trajectories in a diffusion-based world model while remaining close to the behavior distribution. A prioritized adversarial trajectory buffer focuses training on unresolved failure modes, improving robustness on held-out out-of-distribution trajectories in MineRL while controlling out-of-distribution exploitation.",
  },
  {
    year: "2026",
    title: "LLM-WikiRace Benchmark: How Far Can LLMs Plan over Real-World Knowledge Graphs?",
    authors: "Juliusz Ziomek, William Bankes, Lorenz Wolf, Shyam Sundhar Ramesh, Xiaohang Tang, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2602.16902",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2602.16902",
    pdfFile: "https://arxiv.org/pdf/2602.16902.pdf",
    abstract: "We introduce LLM-Wikirace, a benchmark for evaluating planning, reasoning, and world knowledge in large language models (LLMs). In LLM-Wikirace, models must efficiently navigate Wikipedia hyperlinks step by step to reach a target page from a given source, requiring look-ahead planning and the ability to reason about how concepts are connected in the real world.",
    githubLink: "https://llmwikirace.github.io/"
  },
  {
    year: "2026",
    title: "Multi-Task GRPO: Reliable LLM Reasoning Across Tasks",
    authors: "Shyam Sundhar Ramesh, Xiaotong Ji, Matthieu Zimmer, Sangwoong Yoon, Zhiyong Wang, Haitham Bou Ammar, Aurelien Lucchi, Ilija Bogunovic",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2602.05547",
    pdfFile: "https://arxiv.org/pdf/2602.05547.pdf",
    abstract: "When standard GRPO methods are adapted for multi-task scenarios, some tasks receive disproportionate attention while others fall behind. We introduce MT-GRPO, which dynamically adjusts task weights to explicitly optimize worst-task performance and promote balanced progress, and implements a sampling method ensuring policy gradients align with these weights. Our experiments demonstrate substantial gains: MT-GRPO achieves significant improvement on worst-task performance compared to baseline approaches while requiring significantly fewer training steps for convergence.",
    githubLink: "https://github.com/rsshyam/MT-GRPO",
  },
  {
    year: "2025",
    title: "Imagined Autocurricula",
    authors: "Ahmet H. Guzel, Matthew Thomas Jackson, Jarek Luca Liesen, Tim Rocktäschel, Jakob Nicolaus Foerster, Ilija Bogunovic, Jack Parker-Holder",
    venue: "NeurIPS 2025",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2509.13341",
    abstract: "IMAC (Imagined Autocurricula) trains robust AI agents entirely within world models by automatically generating a curriculum of diverse imagined environments, eliminating the need for massive real-world data or accurate simulators. By combining world models with Unsupervised Environment Design, we demonstrate strong generalization to novel tasks, paving the way for training generally capable agents using large-scale foundation world models.",
    pdfFile: "https://arxiv.org/pdf/2509.13341.pdf",
    blogLink: "https://sites.google.com/view/imagined-autocurricula/home",
  },

  {
    year: "2026",
    title: "wd1: Weighted Policy Optimization for Reasoning in Diffusion Language Models",
    authors: "Xiaohang Tang, Rares Dolga, Sangwoong Yoon, Ilija Bogunovic",
    venue: "International Conference on Learning Representations (ICLR)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2507.08838",
    abstract: "Improving the reasoning capabilities of diffusion-based large language models (dLLMs) through reinforcement learning remains an open problem due to the intractability of likelihood functions. We introduce wd1, a weighted policy optimization algorithm that addresses this challenge by reducing the use of approximated likelihoods. Our approach demonstrates superior performance on reasoning benchmarks while maintaining computational efficiency in diffusion model training.",
    pdfFile: "https://arxiv.org/pdf/2507.08838.pdf",
    githubLink: "https://github.com/xiaohangt/wd1",
    blogLink: "https://ucl-diffusion-reasoning.github.io/wd1-demo/",
  },
  {
    year: "2026",
    title: "Robust Multi-Objective Controlled Decoding of Large Language Models",
    authors: "Seongho Son, William Bankes, Sangwoong Yoon, Shyam Sundhar Ramesh, Xiaohang Tang, Ilija Bogunovic",
    venue: "International Conference on Learning Representations (ICLR)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2503.08796",
    pdfFile: "https://arxiv.org/pdf/2503.08796.pdf",
    githubLink: "https://github.com/williambankes/robust-multi-objective-decoding",
    videoLink: "https://recorder-v3.slideslive.com/?share=108956&s=5022e321-8033-420d-9f2c-eacd91eea12b",
    abstract: "Test-time alignment of Large Language Models to human preferences typically relies on predefined weights or averages, leading to unbalanced outcomes across multiple objectives. We introduce Robust Multi-Objective Decoding (RMOD), a novel inference-time algorithm that optimizes worst-case rewards through a maximin game formulation. RMOD achieves equitable alignment across diverse objectives with minimal computational overhead, outperforming baselines by up to 20% while maintaining efficiency for contemporary LLMs.",
  },
  {
    year: "2025",
    title: "This Is Your Doge, If It Please You: Exploring Deception and Robustness in Mixture of LLMs",
    authors: "Lorenz Wolf, Sangwoong Yoon, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2503.05856",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2503.05856",
    githubLink: "https://github.com/lorenzflow/robust-moa",
    abstract: "Mixture of large language model (LLM) Agents (MoA) architectures achieve state-of-the-art performance on benchmarks like AlpacaEval 2.0 through collaborative inference. However, comprehensive evaluation of their safety and reliability remains missing. We systematically investigate deception and robustness in MoA systems, revealing critical vulnerabilities and proposing mitigation strategies to improve their trustworthiness in real-world deployment.",
    pdfFile: "https://arxiv.org/pdf/2503.05856.pdf"
  },
  {
    year: "2026",
    title: "RSPO: Regularized Self-Play Alignment of Large Language Models",
    authors: "Xiaohang Tang, Sangwoong Yoon, Seongho Son, Huizhuo Yuan, Quanquan Gu, Ilija Bogunovic",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2503.00030",
    abstract: "Self-play alignment formulates preference optimization as a two-player game for fine-tuning large language models, but regularization strategies remain underexplored. We propose Regularized Self-Play Optimization (RSPO), which introduces principled regularization mechanisms to prevent over-optimization while maintaining alignment effectiveness. Our approach demonstrates improved stability and performance compared to existing self-play methods across diverse alignment tasks.",
    pdfFile: "https://arxiv.org/pdf/2503.00030.pdf"
  },
  {
    year: "2025",
    title: "Almost Surely Safe Alignment of Large Language Models at Inference-Time",
    authors: "Xiaotong Ji, Shyam Sundhar Ramesh, Matthieu Zimmer, Ilija Bogunovic, Jun Wang, Haitham Bou Ammar",
    venue: "arXiv preprint arXiv:2502.01208",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2502.01208",
    abstract: "We introduce a novel inference-time alignment approach that generates safe LLM responses with probability approaching one. Our method models safe response generation as a constrained Markov Decision Process in the latent space, using dynamic safety state tracking and penalty mechanisms. The resulting InferenceGuard system provides formal safety guarantees while maintaining task performance, offering a computationally efficient alternative to resource-intensive training-based alignment methods.",
    pdfFile: "https://arxiv.org/pdf/2502.01208.pdf",
    huggingFaceLink: "https://huggingface.co/papers/2502.01208"
  },
  {
    year: "2025",
    title: "Sample Efficient Preference Alignment in LLMs via Active Exploration",
    authors: "Viraj Mehta, Syrine Belakaria, Vikramjeet Das, Ojash Neopane, Yijia Dai, Ilija Bogunovic, Barbara Engelhardt, Stefano Ermon, Jeff Schneider, Willie Neiswanger",
    venue: "Conference on Language Modeling (COLM)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2312.00267",
    pdfFile: "https://arxiv.org/pdf/2312.00267.pdf",
    githubLink: "https://github.com/belakaria/active-llm-alignment",
    abstract: "Proposes active exploration techniques for sample efficient preference alignment in large language models, reducing the amount of human feedback required for effective alignment."
  },
  {
    year: "2025",
    title: "Mean-Field Bayesian Optimisation",
    authors: "Petar Steinberg, Juliusz Ziomek, Matej Jusup, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2502.12315",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2502.12315",
    pdfFile: "https://arxiv.org/pdf/2502.12315.pdf",
    abstract: "Bayesian optimization faces scalability challenges when applied to high-dimensional problems with large datasets. We introduce mean-field approaches that decompose complex optimization landscapes into tractable subproblems while preserving global optimization properties. Our method enables efficient Bayesian optimization for large-scale applications previously considered intractable."
  },
  {
    year: "2025",
    title: "Synthetic Data is Sufficient for Zero-Shot Visual Generalization from Offline Data",
    authors: "Ahmet Hamdi Güzel, Ilija Bogunovic, Jack Parker-Holder",
    venue: "Transactions on Machine Learning Research (TMLR)",
    type: "Journal Paper",
    arxivLink: "https://arxiv.org/abs/2508.12356",
    pdfFile: "https://arxiv.org/pdf/2508.12356.pdf",
    abstract: "Vision-based offline reinforcement learning often suffers from poor generalization due to limited data diversity. We demonstrate that synthetic data generation through a two-step process—dataset augmentation followed by diffusion-based latent space sampling—significantly improves zero-shot generalization. Our approach works across continuous and discrete action spaces without algorithm modifications, substantially reducing generalization gaps while maintaining computational efficiency."
  },
  {
    year: "2024",
    title: "REDUCR: Robust Data Downsampling Using Class Priority Reweighting",
    authors: "William Bankes, George Hughes, Ilija Bogunovic, Zi Wang",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2312.00486",
    pdfFile: "https://arxiv.org/pdf/2312.00486.pdf",
    githubLink: "https://github.com/williambankes/REDUCR",
    abstract: "Data Downsampling algorithm robust to class imbalance and class distribution shifts."
  },     
  {
    year: "2024",
    title: "Sample-efficient Bayesian Optimisation Using Known Invariances",
    authors: "Theodore Brown, Alexandru Cioba, Ilija Bogunovic",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2410.16972",
    pdfFile: "https://arxiv.org/pdf/2410.16972.pdf",
    githubLink: "https://github.com/theo-brown/bayesopt_with_invariances",
    codeLink: "https://github.com/theo-brown/invariantkernels",
    blogLink: "https://theobrown.uk/blog/invariantbo/",
    slidesLink: "https://theobrown.uk/talks/invariantbo/slides.html#/title-slide",
    abstract: "We explore BO of functions that exhibit invariance to a known group of transformations (symmetries). We show the inefficiency of vanilla and constrained BO in such cases, and provide theoretical asymptotic bounds on the performance of symmetry-aware algorithms. We demonstrate our method on a range of synthetic invariant and quasi-invariant functions, and investigate a low-cost approximation where only some of the symmetries are incorporated into the kernel. Finally, we use invariant BO to design a current drive system for a nuclear fusion reactor. "
  },
  {
    year: "2024",
    title: "Sample-Efficient Regret-Minimizing Double Oracle in Extensive-Form Games",
    authors: "Xiaohang Tang, Chiyuan Wang, Chengdong Ma, Ilija Bogunovic, Stephen McAleer, Yaodong Yang",
    venue: "arXiv preprint arXiv:2411.00954",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2411.00954",
    abstract: "We propose Adaptive Double Oracle (AdaDO), which reduces the exponential sample complexity of XDO to polynomial by optimizing expansion frequency, and introduce a theoretical framework, Regret-Minimizing Double Oracle (RMDO), to guide efficient algorithm design. Empirical results show that AdaDO outperforms strong baselines while RMDO further enhances convergence and scalability for complex multi-agent tasks.",
    pdfFile: "https://arxiv.org/pdf/2411.00954.pdf",
  },
  {
    year: "2024",
    title: "Group Robust Preference Optimization in Reward-free RLHF",
    authors: "Shyam Sundhar Ramesh, Yifan Hu, Iason Chaimalas, Viraj Mehta, Pier Giuseppe Sessa, Haitham Bou Ammar, Ilija Bogunovic",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2405.20304",
    pdfFile: "https://arxiv.org/pdf/2405.20304.pdf",
    abstract: "Adapting large language models (LLMs) for specific tasks usually involves fine-tuning through reinforcement learning with human feedback (RLHF) on preference data. While these data often come from diverse labelers' groups (e.g., different demographics, ethnicities, company teams, etc.), traditional RLHF approaches adopt a \"one-size-fits-all\" approach, i.e., they indiscriminately assume and optimize a single preference model, thus not being robust to unique characteristics and needs of the various groups. To address this limitation, we propose a novel Group Robust Preference Optimization (GRPO) method to align LLMs to individual groups' preferences robustly. Our approach builds upon reward-free direct preference optimization methods, but unlike previous approaches, it seeks a robust policy which maximizes the worst-case group performance. To achieve this, GRPO adaptively and sequentially weights the importance of different groups, prioritizing groups with worse cumulative loss. We theoretically study the feasibility of GRPO and analyze its convergence for the log-linear policy class. By fine-tuning LLMs with GRPO using diverse group-based global opinion data, we significantly improved performance for the worst-performing groups, reduced loss imbalances across groups, and improved probability accuracies compared to non-robust baselines.",
    githubLink: "https://github.com/rsshyam/GRPO",
    videoLink: "https://slideslive.com/39027665",
    blogLink: "https://medium.com/@haitham.bouammar71/pluralistic-alignment-of-llms-fix-your-algorithm-not-just-your-data-a0686ec7a279",
  },
  {
    year: "2024",
    title: "Safe Model-Based Multi-Agent Mean-Field Reinforcement Learning",
    authors: "Matej Jusup, Barna Pásztor, Tadeusz Janik, Kenan Zhang, Francesco Corman, Andreas Krause, Ilija Bogunovic",
    venue: "International Conference on Autonomous Agents and Multiagent Systems (AAMAS)",
    type: "Conference Paper",
    abstract: "Addresses safe multi-agent reinforcement learning in mean-field settings using model-based approaches."
  },
  {
    year: "2025",
    title: "Right Now, Wrong Then: Non-Stationary Direct Preference Optimization under Preference Drift",
    authors: "Seongho Son, William Bankes, Sayak Ray Chowdhury, Brooks Paige, Ilija Bogunovic",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2407.18676",
    pdfFile: "https://arxiv.org/pdf/2407.18676.pdf",
    githubLink: "https://github.com/geronest/ns-dpo",
    videoLink: "https://icml.cc/virtual/2025/poster/44703",
    abstract: "Reinforcement learning from human feedback (RLHF) aligns Large Language Models (LLMs) with human preferences. However, these preferences can often change over time due to external factors (e.g. environment change and societal influence). Consequently, what was wrong then might be right now. Current preference optimization algorithms do not account for temporal preference drift in their modeling, which can lead to severe misalignment. To address this limitation, we use a Dynamic Bradley-Terry model that models preferences via time-dependent reward functions, and propose Non-Stationary Direct Preference Optimisation (NS-DPO). By introducing a discount parameter in the loss function, NS-DPO applies exponential weighting, which proportionally focuses learning on more time-relevant datapoints. We theoretically analyse the convergence of NS-DPO in the offline setting, providing upper bounds on the estimation error caused by non-stationary preferences. Finally, we demonstrate the effectiveness of NS-DPO for fine-tuning LLMs in scenarios with drifting preferences. By simulating preference drift using renowned reward models and modifying popular LLM datasets accordingly, we show that NS-DPO fine-tuned LLMs remain robust under non-stationarity, significantly outperforming baseline algorithms that ignore temporal preference changes, without sacrificing performance in stationary cases."
  },
  {
    year: "2024",
    title: "Adversarially Robust Decision Transformer",
    authors: "Xiaohang Tang, Afonso Marques, Parameswaran Kamalaruban, Ilija Bogunovic",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2407.18414",
    pdfFile: "https://arxiv.org/pdf/2407.18414.pdf",
    abstract: "Enhances robustness of reward-conditioned sequence modeling via minimax returns-to-go.",
    githubLink: "https://github.com/xiaohangt/ardt",
  },
  {
    year: "2024",
    title: "Distributionally Robust Model-based Reinforcement Learning with Large State Spaces",
    authors: "Shyam Sundhar Ramesh, Pier Giuseppe Sessa, Yifan Hu, Andreas Krause, Ilija Bogunovic",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2309.02236",
    pdfFile: "https://arxiv.org/pdf/2309.02236.pdf",
    abstract: "Three major challenges in reinforcement learning are the complex dynamical systems with large state spaces, the costly data acquisition processes, and the deviation of real-world dynamics from the training environment deployment. To overcome these issues, we study distributionally robust Markov decision processes with continuous state spaces under the widely used Kullback-Leibler, chi-square, and total variation uncertainty sets. We propose a model-based approach that utilizes Gaussian Processes and the maximum variance reduction algorithm to efficiently learn multi-output nominal transition dynamics, leveraging access to a generative model (i.e., simulator). We further demonstrate the statistical sample complexity of the proposed method for different uncertainty sets. These complexity bounds are independent of the number of states and extend beyond linear dynamics, ensuring the effectiveness of our approach in identifying near-optimal distributionally-robust policies. The proposed method can be further combined with other model-free distributionally robust reinforcement learning methods to obtain a near-optimal robust policy. Experimental results demonstrate the robustness of our algorithm to distributional shifts and its superior performance in terms of the number of samples needed.",
    githubLink: "https://github.com/rsshyam/MVR-RFQI/tree/main",
  },
  {
    year: "2023",
    title: "Robust Best-arm Identification in Linear Bandits",
    authors: "Wei Wang, Sattar Vakili, Ilija Bogunovic",
    venue: "arXiv preprint arXiv:2311.04731",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2311.04731",
    pdfFile: "https://arxiv.org/pdf/2311.04731.pdf",
    abstract: "Studies the robust best-arm identification problem in linear rewards, proposing both static and adaptive bandit algorithms that achieve sample complexity matching instance-dependent lower bounds."
  },
  {
    year: "2023",
    title: "Graph Neural Network Powered Bayesian Optimization for Large Molecular Spaces",
    authors: "Miles Wang-Henderson, Bartu Soyuer, Parnian Kassraie, Andreas Krause, Ilija Bogunovic",
    venue: "ICML 2023 Workshop on Structured Probabilistic Inference & Generative Modeling",
    type: "Workshop Paper",
    pdfFile: "https://openreview.net/forum?id=QIrgM7uybw#all",
    abstract: "Applies graph neural networks to Bayesian optimization for molecular discovery in large chemical spaces."
  },
  {
    year: "2024",
    title: "Safe Model-Based Multi-Agent Mean-Field Reinforcement Learning",
    authors: "Matej Jusup, Barna Pásztor, Tadeusz Janik, Kenan Zhang, Francesco Corman, Andreas Krause, Ilija Bogunovic",
    venue: "International Conference on Autonomous Agents and Multiagent Systems (AAMAS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2306.17052",
    pdfFile: "https://arxiv.org/pdf/2306.17052.pdf",
    abstract: "Addresses safe multi-agent reinforcement learning in mean-field settings using model-based approaches."
  },
  {
    year: "2023",
    title: "Efficient Planning in Combinatorial Action Spaces with Applications to Cooperative Multi-Agent Reinforcement Learning",
    authors: "Vasyl Tkachuk, Seyed Alireza Bakhtiari, Johannes Kirschner, Matej Jusup, Ilija Bogunovic, Csaba Szepesvári",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2302.04376",
    pdfFile: "https://arxiv.org/pdf/2302.04376.pdf",
    abstract: "Addresses efficient planning in combinatorial action spaces with applications to cooperative multi-agent reinforcement learning."
  },
  {
    year: "2023",
    title: "Graph Neural Bayesian Optimization for Virtual Screening",
    authors: "Miles Wang-Henderson, Bartu Soyuer, Parnian Kassraie, Andreas Krause, Ilija Bogunovic",
    venue: "NeurIPS 2023 Workshop on Adaptive Experimental Design and Active Learning in the Real World",
    type: "Workshop Paper",
    pdfFile: "https://openreview.net/forum?id=t3PzfH98Mq",
    abstract: "Applies graph neural Bayesian optimization techniques to virtual screening for drug discovery applications."
  },
  {
    year: "2023",
    title: "Near-optimal Policy Identification in Active Reinforcement Learning",
    authors: "Xiang Li, Viraj Mehta, Johannes Kirschner, Ian Char, Willie Neiswanger, Jeff Schneider, Andreas Krause, Ilija Bogunovic",
    venue: "International Conference on Learning Representations (ICLR) - Top 5%",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2212.09510",
    pdfFile: "https://arxiv.org/pdf/2212.09510.pdf",
    abstract: "Proposes the AE-LSVI algorithm for best-policy identification, combining optimism with pessimism for active exploration in reinforcement learning with costly data acquisition and large state spaces."
  },
  {
    year: "2022",
    title: "A Robust Phased Elimination Algorithm for Corruption-Tolerant Gaussian Process Bandits",
    authors: "Ilija Bogunovic, Zihan Li, Andreas Krause, Jonathan Scarlett",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2202.01850",
    pdfFile: "https://arxiv.org/pdf/2202.01850.pdf",
    abstract: "Proposes a robust algorithm for Gaussian process bandits that tolerates adversarial corruption in observations."
  },
  {
    year: "2022",
    title: "Graph Neural Network Bandits",
    authors: "Parnian Kassraie, Andreas Krause, Ilija Bogunovic",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2207.06456",
    pdfFile: "https://arxiv.org/pdf/2207.06456.pdf",
    abstract: "Introduces bandit algorithms that leverage graph neural networks for improved exploration in structured environments."
  },
  {
    year: "2022",
    title: "Movement Penalized Bayesian Optimization with Application to Wind Energy Systems",
    authors: "Shyam Sundhar Ramesh, Pier Giuseppe Sessa, Andreas Krause, Ilija Bogunovic",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    abstract: "Contextual Bayesian optimization (CBO) is a powerful framework for sequential decision-making given side information, with important applications, e.g., in wind energy systems. In this setting, the learner receives context (e.g., weather conditions) at each round, and has to choose an action (e.g., turbine parameters). Standard algorithms assume no cost for switching their decisions at every round. However, in many practical applications, there is a cost associated with such changes, which should be minimized. We introduce the episodic CBO with movement costs problem and, based on the online learning approach for metrical task systems of Coester and Lee (2019), propose a novel randomized mirror descent algorithm that makes use of Gaussian Process confidence bounds. We compare its performance with the offline optimal sequence for each episode and provide rigorous regret guarantees. We further demonstrate our approach on the important real-world application of altitude optimization for Airborne Wind Energy Systems. In the presence of substantial movement costs, our algorithm consistently outperforms standard CBO algorithms.",
    arxivLink: "https://arxiv.org/abs/2210.08087",
    pdfFile: "https://arxiv.org/pdf/2210.08087.pdf",
    videoLink: "https://slideslive.com/38990489"
  },
  {
    year: "2021",
    title: "Misspecified Gaussian Process Bandit Optimization",
    authors: "Ilija Bogunovic, Andreas Krause",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2111.05008",
    pdfFile: "https://arxiv.org/pdf/2111.05008.pdf",
    abstract: "Considers optimizing black-box functions with noisy bandit feedback in a misspecified kernelized bandit setting where the unknown function can be ε-uniformly approximated by a function with bounded norm in some RKHS."
  },
  {
    year: "2021",
    title: "Efficient Model-based Multi-Agent Mean-Field Reinforcement Learning",
    authors: "Barna Pásztor, Ilija Bogunovic, Andreas Krause",
    venue: "arXiv preprint arXiv:2107.04050",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2107.04050",
    pdfFile: "https://arxiv.org/pdf/2107.04050.pdf",
    abstract: "Addresses efficient model-based reinforcement learning in multi-agent mean-field settings with theoretical and empirical analysis."
  },
  {
    year: "2021",
    title: "Online Submodular Resource Allocation with Applications to Rebalancing Shared Mobility Systems",
    authors: "Pier Giuseppe Sessa, Ilija Bogunovic, Andreas Krause, Maryam Kamgarpour",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    pdfFile: "http://proceedings.mlr.press/v139/sessa21a/sessa21a.pdf",
    abstract: "Addresses the problem of allocating agents to resources to maximize cumulative welfare in shared mobility systems using submodular optimization."
  },
  {
    year: "2021",
    title: "Combining Pessimism with Optimism for Robust and Efficient Model-Based Deep Reinforcement Learning",
    authors: "Sebastian Curi, Ilija Bogunovic, Andreas Krause",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2103.10369",
    pdfFile: "https://arxiv.org/pdf/2103.10369.pdf",
    abstract: "Proposes the Robust Hallucinated Upper-Confidence RL (RH-UCRL) algorithm to solve robust RL problems while attaining near-optimal sample complexity guarantees."
  },
  {
    year: "2021",
    title: "Stochastic Linear Bandits Robust to Adversarial Attacks",
    authors: "Ilija Bogunovic, Arpan Losalka, Andreas Krause, Jonathan Scarlett",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2007.03285",
    pdfFile: "https://arxiv.org/pdf/2007.03285.pdf",
    abstract: "Considers stochastic linear bandit problems where rewards are subject to both random noise and adversarial attacks with budget constraints."
  },
  {
    year: "2021",
    title: "Cost-efficient Online Hyperparameter Optimization",
    authors: "Jialin Wang, Muhan Ren, Ilija Bogunovic, Yuwen Xiong, Raquel Urtasun",
    venue: "arXiv preprint arXiv:2101.06590",
    type: "Preprint",
    arxivLink: "https://arxiv.org/abs/2101.06590",
    pdfFile: "https://arxiv.org/pdf/2101.06590.pdf",
    abstract: "Proposes cost-efficient methods for online hyperparameter optimization with theoretical and practical contributions."
  },
  {
    year: "2021",
    title: "DP-Sniper: Black-Box Discovery of Differential Privacy Violations using Classifiers",
    authors: "Benjamin Bichsel, Samuel Steffen, Ilija Bogunovic, Martin Vechev",
    venue: "IEEE Symposium on Security and Privacy (SP)",
    type: "Conference Paper",
    pdfFile: "https://files.sri.inf.ethz.ch/website/papers/sp21-dpsniper.pdf",
    githubLink: "https://github.com/eth-sri/dp-sniper",
    abstract: "Introduces a black-box method for discovering differential privacy violations using machine learning classifiers."
  },
  {
    year: "2021",
    title: "Risk-averse Heteroscedastic Bayesian Optimization",
    authors: "Anastasiia Makarova, Ilnura Usmanova, Ilija Bogunovic, Andreas Krause",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2111.03637",
    pdfFile: "https://arxiv.org/pdf/2111.03637.pdf",
    abstract: "Generalizes Bayesian optimization to trade mean and input-dependent variance of the objective, proposing RAHBO algorithm that identifies solutions with high return and low noise variance."
  },
  {
    year: "2020",
    title: "Corruption-tolerant Gaussian Process Bandit Optimization",
    authors: "Ilija Bogunovic, Andreas Krause, Jonathan Scarlett",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2003.01971",
    pdfFile: "https://arxiv.org/pdf/2003.01971.pdf",
    abstract: "Proposes corruption-tolerant algorithms for Gaussian process bandit optimization that maintain performance even when observations are adversarially corrupted."
  },
  {
    year: "2020",
    title: "Mixed Strategies for Robust Optimization of Unknown Objectives",
    authors: "Pier Giuseppe Sessa, Ilija Bogunovic, Maryam Kamgarpour, Andreas Krause",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2002.12613",
    pdfFile: "https://arxiv.org/pdf/2002.12613.pdf",
    abstract: "Develops mixed strategies for robust optimization problems when the objective function is unknown and must be learned through noisy evaluations."
  },
  {
    year: "2020",
    title: "Distributionally Robust Bayesian Optimization",
    authors: "Johannes Kirschner, Ilija Bogunovic, Stefanie Jegelka, Andreas Krause",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2002.09038",
    pdfFile: "https://arxiv.org/pdf/2002.09038.pdf",
    abstract: "Addresses robust optimization problems in Bayesian optimization under distributional uncertainty."
  },
  {
    year: "2020",
    title: "Contextual Games: Multi-Agent Learning with Side Information",
    authors: "Pier Giuseppe Sessa, Ilija Bogunovic, Andreas Krause, Maryam Kamgarpour",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2107.06327",
    pdfFile: "https://arxiv.org/pdf/2107.06327.pdf",
    abstract: "Formulates the novel class of contextual games, a type of repeated games driven by contextual information at each round."
  },
  {
    year: "2020",
    title: "Learning to Play Sequential Games versus Unknown Opponents",
    authors: "Pier Giuseppe Sessa, Ilija Bogunovic, Maryam Kamgarpour, Andreas Krause",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/2007.05271",
    pdfFile: "https://arxiv.org/pdf/2007.05271.pdf",
    githubLink: "https://github.com/sessap/stackelucb",
    abstract: "Develops algorithms for learning to play sequential games against unknown opponents in multi-agent settings."
  },
  {
    year: "2019",
    title: "No-Regret Learning in Unknown Games with Correlated Payoffs",
    authors: "Pier Giuseppe Sessa, Ilija Bogunovic, Maryam Kamgarpour, Andreas Krause",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1909.08540",
    pdfFile: "https://arxiv.org/pdf/1909.08540.pdf",
    abstract: "Formulates the novel class of contextual games, a type of repeated games driven by contextual information at each round."
  },
  {
    year: "2019",
    title: "Overlapping Multi-Bandit Best Arm Identification",
    authors: "Jonathan Scarlett, Ilija Bogunovic, Volkan Cevher",
    venue: "IEEE International Symposium on Information Theory (ISIT)",
    type: "Conference Paper",
    abstract: "Addresses the best arm identification problem in overlapping multi-bandit settings.",
    pdfFile: "https://ieeexplore.ieee.org/document/8849327"
  },
  {
    year: "2018",
    title: "High-Dimensional Bayesian Optimization via Additive Models with Overlapping Groups",
    authors: "Paul Rolland, Jonathan Scarlett, Ilija Bogunovic, Volkan Cevher",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1802.07028",
    pdfFile: "https://arxiv.org/pdf/1802.07028.pdf",
    abstract: "Proposes additive models with overlapping groups for high-dimensional Bayesian optimization."
  },
  {
    year: "2018",
    title: "Robust Maximization of Non-Submodular Objectives",
    authors: "Ilija Bogunovic, Junyao Zhao, Volkan Cevher",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1802.07073",
    pdfFile: "https://arxiv.org/pdf/1802.07073.pdf",
    abstract: "Addresses robust maximization problems for non-submodular objective functions."
  },
  {
    year: "2017",
    title: "Lower Bounds on Regret for Noisy Gaussian Process Bandit Optimization",
    authors: "Jonathan Scarlett, Ilija Bogunovic, Volkan Cevher",
    venue: "Conference on Learning Theory (COLT)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1706.00090",
    pdfFile: "https://arxiv.org/pdf/1706.00090.pdf",
    abstract: "Establishes theoretical lower bounds for regret in noisy Gaussian process bandit optimization."
  },
  {
    year: "2017",
    title: "Robust Submodular Maximization: A Non-Uniform Partitioning Approach",
    authors: "Ilija Bogunovic, Slobodan Mitrović, Jonathan Scarlett, Volkan Cevher",
    venue: "International Conference on Machine Learning (ICML)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1706.04918",
    pdfFile: "https://arxiv.org/pdf/1706.04918.pdf",
    abstract: "Proposes a non-uniform partitioning approach for robust submodular maximization."
  },
  {
    year: "2017",
    title: "Streaming Robust Submodular Maximization: A Partitioned Thresholding Approach",
    authors: "Slobodan Mitrović, Ilija Bogunovic, Ashkan Norouzi-Fard, Jakub Tarnawski, Volkan Cevher",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1711.02598",
    pdfFile: "https://arxiv.org/pdf/1711.02598.pdf",
    abstract: "Proposes a robust streaming algorithm for submodular maximization using a partitioned thresholding approach that maintains performance even when elements are adversarially removed."
  },
  {
    year: "2018",
    title: "Adversarially Robust Optimization with Gaussian Processes",
    authors: "Ilija Bogunovic, Jonathan Scarlett, Stefanie Jegelka, Volkan Cevher",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1810.10775",
    pdfFile: "https://arxiv.org/pdf/1810.10775.pdf",
    abstract: "Addresses robust optimization problems using Gaussian processes in adversarial settings."
  },
  {
    year: "2016",
    title: "Learning-based Compressive Subsampling",
    authors: "Luca Baldassarre, Yen-Huan Li, Jonathan Scarlett, Baran Gözcü, Ilija Bogunovic, Volkan Cevher",
    venue: "IEEE Journal of Selected Topics in Signal Processing",
    type: "Journal Article",
    arxivLink: "https://arxiv.org/abs/1510.06188",
    pdfFile: "https://arxiv.org/pdf/1510.06188.pdf",
    abstract: "Proposes learning-based approaches for compressive subsampling in signal processing applications."
  },
  {
    year: "2016",
    title: "Time-Varying Gaussian Process Bandit Optimization",
    authors: "Ilija Bogunovic, Jonathan Scarlett, Volkan Cevher",
    venue: "International Conference on Artificial Intelligence and Statistics (AISTATS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1601.06650",
    pdfFile: "https://arxiv.org/pdf/1601.06650.pdf",
    abstract: "Considers sequential Bayesian optimization problems with bandit feedback, modeling the reward function using a Gaussian process whose evolution obeys a simple Markov model."
  },
  {
    year: "2016",
    title: "An Efficient Streaming Algorithm for the Submodular Cover Problem",
    authors: "Ashkan Norouzi-Fard, Abbas Bazzi, Marwa El Halabi, Ilija Bogunovic, Ya-Ping Hsieh, Volkan Cevher",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1611.08574",
    pdfFile: "https://arxiv.org/pdf/1611.08574.pdf",
    abstract: "Proposes an efficient streaming algorithm for solving the submodular cover problem with theoretical guarantees."
  },
  {
    year: "2016",
    title: "Truncated Variance Reduction: A Unified Approach to Bayesian Optimization and Level-Set Estimation",
    authors: "Ilija Bogunovic, Jonathan Scarlett, Andreas Krause, Volkan Cevher",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    type: "Conference Paper",
    arxivLink: "https://arxiv.org/abs/1610.07379",
    pdfFile: "https://arxiv.org/pdf/1610.07379.pdf",
    abstract: "Presents the truncated variance reduction (TruVaR) algorithm that treats Bayesian optimization and level-set estimation with Gaussian processes in a unified fashion."
  }
];

const ABSTRACT_LIMIT = 280;

/** An abstract cut at a word near the limit, with a small control to read the rest. */
const Abstract = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false);
  if (!text) return null;
  const long = text.length > ABSTRACT_LIMIT;
  const cut = long ? text.slice(0, text.lastIndexOf(" ", ABSTRACT_LIMIT)).replace(/[,.;:]$/, "") : text;
  return (
    <p className="t-2 max-w-[66ch] text-ink">
      {open || !long ? text : <>{cut}<span className="text-ink-muted">…</span></>}
      {long && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="group ml-2 inline-flex translate-y-[-0.1em] items-center gap-1 rounded-full bg-paper-2 py-0.5 pl-1.5 pr-2.5 align-middle text-sm font-medium text-ink transition-colors duration-200 hover:bg-carmine hover:text-paper"
        >
          {open ? (
            <Minus aria-hidden="true" strokeWidth={2} className="h-3.5 w-3.5" />
          ) : (
            <Plus aria-hidden="true" strokeWidth={2} className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" />
          )}
          {open ? "Less" : "More"}
        </button>
      )}
    </p>
  );
};

/** One year of the complete list, folding open and closed under its heading. */
const YearGroup = ({ year, count, defaultOpen, children }: { year: string; count: number; defaultOpen: boolean; children: ReactNode }) => {
  const [open, setOpen] = useState(defaultOpen);
  const panel = useId();
  return (
    <section className="border-t border-beige" aria-labelledby={`all-${year}`}>
      <h2 id={`all-${year}`} className="font-semibold text-ink">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panel}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="t-4 transition-colors duration-200 group-hover:text-carmine">{year}</span>
          <span className="flex items-center gap-4">
            <span className="t-1 font-body font-normal text-ink-soft">
              {count} paper{count === 1 ? "" : "s"}
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-paper-2 transition-colors duration-200 group-hover:bg-carmine group-hover:text-paper">
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className={`h-5 w-5 transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
              />
            </span>
          </span>
        </button>
      </h2>
      <div id={panel} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" {...(open ? {} : { inert: "" })}>
          <div className="pb-12 pt-2">{children}</div>
        </div>
      </div>
    </section>
  );
};

const Publications = () => {
  const newestPublications = publications.filter(paper => paper.year !== "2024").slice(0, 5);

  const groupByYear = (list: typeof publications) => {
    const byYear = list.reduce((acc, paper) => {
      (acc[paper.year] ||= []).push(paper);
      return acc;
    }, {} as Record<string, typeof publications>);
    const years = Object.keys(byYear).sort((a, b) => parseInt(b) - parseInt(a));
    return { byYear, years };
  };

  const generateBibTeX = (paper: typeof publications[0]) => {
    // Create a clean key from author and title
    const firstAuthor = paper.authors.split(',')[0].trim().split(' ').pop()?.toLowerCase() || 'author';
    const firstWord = paper.title.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
    const key = `${firstAuthor}${paper.year}${firstWord}`;
    
    // Clean up fields for BibTeX format
    const cleanTitle = paper.title.replace(/[{}]/g, '');
    const cleanAbstract = paper.abstract?.replace(/[{}]/g, '').substring(0, 500) + (paper.abstract && paper.abstract.length > 500 ? '...' : '');
    
    // Determine BibTeX entry type and appropriate fields based on publication type and venue
    let entryType = 'misc';
    let venueField = 'howpublished';
    
    if (paper.type === 'Journal Article') {
      entryType = 'article';
      venueField = 'journal';
    } else if (paper.type === 'Conference Paper') {
      entryType = 'inproceedings';
      venueField = 'booktitle';
    } else if (paper.type === 'Preprint' || paper.venue?.includes('arXiv')) {
      entryType = 'misc';
      venueField = 'howpublished';
    }
    
    // Start building BibTeX entry
    let bibtex = `@${entryType}{${key},\n`;
    bibtex += `  title={${cleanTitle}},\n`;
    bibtex += `  author={${paper.authors}},\n`;
    bibtex += `  year={${paper.year}}`;
    
    // Add venue using appropriate field name
    if (paper.venue) {
      bibtex += `,\n  ${venueField}={${paper.venue}}`;
    }
    
    // Add URL (arXiv link or other)
    if (paper.arxivLink) {
      bibtex += `,\n  url={${paper.arxivLink}}`;
    }
    
    // Add abstract
    if (cleanAbstract) {
      bibtex += `,\n  abstract={${cleanAbstract}}`;
    }
    
    // Add additional fields for specific entry types
    if (entryType === 'article' && paper.venue) {
      // For journal articles, you might want to add volume, number, pages if available
      // Currently we only have the full venue string
    } else if (entryType === 'inproceedings' && paper.venue) {
      // For conference papers, venue is already in booktitle
      // You could add organization, address, pages if available
    }
    
    bibtex += `\n}`;
    return bibtex;
  };

  const renderRecentPublications = (publicationList: typeof publications) => {
    const { byYear, years } = groupByYear(publicationList);
    return (
      <div className="space-y-20">
        {years.map(year => (
          <section key={year} aria-labelledby={`recent-${year}`}>
            <h2 id={`recent-${year}`} className="t-4 font-semibold text-ink">{year}</h2>
            <div className="mt-10 space-y-16">
              {byYear[year].map((paper) => (
                <Reveal key={paper.title} as="article" className="grid gap-6 sm:grid-cols-[10rem_1fr] sm:gap-10 lg:grid-cols-[12rem_1fr]">
                  <PDFThumbnail
                    file={paper.pdfFile}
                    alt={`First page of ${paper.title}`}
                    className="aspect-[3/4] w-32 sm:w-full"
                  />
                  <div className="max-w-[72ch] space-y-3">
                    <h3 className="t-3 font-semibold text-ink">
                      <a href={paper.arxivLink} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-carmine">
                        {paper.title}
                      </a>
                    </h3>
                    <p className="t-1 text-ink-soft">{renderAuthors(paper.authors)}</p>
                    <p className="t-1 italic text-ink-soft">{paper.venue}, {paper.year}</p>
                    <Abstract text={paper.abstract ?? ""} />
                    <div className="pt-2">
                      <PaperActions paper={paper} bibtex={generateBibTeX(paper)} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  };

  const renderAllPublications = () => {
    const { byYear, years } = groupByYear(publications);
    return (
      <div className="border-b border-beige">
        {years.map((year, i) => (
          <YearGroup key={year} year={year} count={byYear[year].length} defaultOpen={i === 0}>
            <ul className="space-y-9">
              {byYear[year].map((paper, i) => (
                <li key={`${paper.title}-${i}`} className="max-w-[80ch] space-y-1.5">
                  <h3 className="t-2 font-body font-semibold leading-snug text-ink">
                    <a href={paper.arxivLink} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-carmine">
                      {paper.title}
                    </a>
                  </h3>
                  <p className="t-1 text-ink-soft">{renderAuthors(paper.authors)}</p>
                  <p className="t-1 text-ink-soft">In: {paper.venue}, {paper.year}.</p>
                  <div className="pt-1">
                    <PaperActions paper={paper} bibtex={generateBibTeX(paper)} />
                  </div>
                </li>
              ))}
            </ul>
          </YearGroup>
        ))}
      </div>
    );
  };

  return (
    <Layout>
      <PageHeader
        title="Publications"
        intro="Research contributions to the scientific community through peer-reviewed publications in top-tier conferences and journals."
        aside={
          <div className="rounded-2xl bg-paper-2 p-7">
            <p className="t-2 text-ink">For an up to date publication list:</p>
            <a
              href="https://scholar.google.com/citations?user=xMvt3NEAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-5"
            >
              Google Scholar <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        }
      />

      <div className="wrap pb-[var(--section)]">
        <Tabs defaultValue="newest" className="w-full">
          <TabsList className="mb-14">
            <TabsTrigger value="newest">Recent publications</TabsTrigger>
            <TabsTrigger value="all">Complete list</TabsTrigger>
          </TabsList>
          <TabsContent value="newest">{renderRecentPublications(newestPublications)}</TabsContent>
          <TabsContent value="all">{renderAllPublications()}</TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Publications;
