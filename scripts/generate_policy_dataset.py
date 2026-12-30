#!/usr/bin/env python3
"""
Enhanced Synthetic Policy Comment Dataset Generator
====================================================

Generates a population‑weighted, multilabel policy comment dataset suitable
for aspect‑based sentiment analysis and related NLP/ML tasks.

Key features:
  - 108 policies across 6 regions (India, USA, EU, UK, Canada, Australia)
  - Population‑aware distribution (India gets many more comments)
  - Rich labels per comment:
      * sentiment (4 classes)
      * aspect (10 policy aspects)
      * stakeholder_type (10 types)
      * topic_tags (1–3 topics)
      * recommended_action (10 actions)
      * length bucket, region, year, language, synthetic flag, IDs
  - Reproducible (single seed)
  - Exports CSV, JSON, Parquet (if pyarrow installed)
  - CLI: choose seed, output dir, formats, and whether to emit a report
"""

import argparse
import json
import logging
import random
import textwrap
import uuid
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import List, Tuple

import numpy as np
import pandas as pd


# -----------------------------------------------------------------------------
# Logging
# -----------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger(__name__)


# -----------------------------------------------------------------------------
# Data models
# -----------------------------------------------------------------------------
@dataclass
class Policy:
    policy_id: str
    policy_name: str
    region: str
    year: int
    policy_summary: str

    def to_dict(self):
        return asdict(self)


@dataclass
class Comment:
    synthetic_comment_id: str
    policy_id: str
    policy_name: str
    region: str
    year: int
    comment_text: str
    stakeholder_type: str
    sentiment: str
    aspect: str
    comment_length_words: int
    comment_length_label: str
    topic_tags: str
    recommended_action: str
    language: str
    synthetic: bool

    def to_dict(self):
        return asdict(self)


# -----------------------------------------------------------------------------
# Static datastore
# -----------------------------------------------------------------------------
class PolicyDatastore:
    """Static policy + label vocab definitions."""

    INDIA_POLICIES = [
        ("Aadhaar (Targeted Delivery of Financial and Other Subsidies) Act", 2016),
        ("Goods and Services Tax (GST) Act", 2017),
        ("Right to Information Act", 2005),
        ("National Food Security Act", 2013),
        ("Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)", 2005),
        ("Juvenile Justice (Care and Protection of Children) Act", 2015),
        ("Consumer Protection Act", 2019),
        ("Companies Act (significant amendments - 2013)", 2013),
        ("Information Technology Act (amendments and rules)", 2000),
        ("Real Estate (Regulation and Development) Act (RERA)", 2016),
        ("Reservation policies (various state and national acts)", 1950),
        ("Abolition of Triple Talaq (Muslim Women (Protection of Rights on Marriage) Act)", 2019),
        ("Demonetisation policy (2016) - legal framework and notifications", 2016),
        ("Forest Rights Act (Scheduled Tribes and Other Traditional Forest Dwellers)", 2006),
        ("Protection of Civil Rights Act (Amendments)", 1955),
        ("Securities and Exchange Board of India (SEBI) Regulations (various)", 1992),
        ("National Health Policy (2017) - implementation measures", 2017),
        ("National Education Policy (NEP) 2020 - implementation guidelines", 2020),
        ("Right to Education Act (RTE)", 2009),
        ("Motor Vehicles (Amendment) Act", 2019),
        ("Telecom Regulatory Framework & TRAI measures (various)", 1997),
        ("Public Distribution System reforms (policy measures)", 1990),
        ("Food Safety and Standards Act (FSSAI)", 2006),
        ("Chemical Weapons Convention implementation (CWC rules)", 2000),
        ("Integrated Child Development Services (ICDS) policy updates", 1975),
        ("Labour Code reforms (consolidation of labour laws)", 2020),
        ("Urban Development / Smart Cities Mission policy measures", 2015),
    ]

    USA_POLICIES = [
        ("Affordable Care Act (ACA / Obamacare)", 2010),
        ("Clean Air Act (major amendments)", 1970),
        ("Clean Water Act", 1972),
        ("Dodd-Frank Wall Street Reform and Consumer Protection Act", 2010),
        ("Health Insurance Portability and Accountability Act (HIPAA)", 1996),
        ("Americans with Disabilities Act (ADA)", 1990),
        ("Civil Rights Act (1964) - major enforcement rules", 1964),
        ("Patriot Act (USA PATRIOT Act)", 2001),
        ("Social Security Act Amendments (Medicare/Medicaid expansions)", 1965),
        ("Voting Rights Act (various amendments and enforcement rules)", 1965),
        ("Endangered Species Act", 1973),
        ("Federal Clean Energy / Emission standards (EPA rules)", 2000),
        ("Family and Medical Leave Act (FMLA)", 1993),
        ("Gun Control and Background Check regulations (various)", 1993),
        ("Occupational Safety and Health Act (OSHA regulations)", 1970),
        ("Federal Trade Commission (FTC) consumer protection rules", 1914),
        ("Food Safety Modernization Act (FSMA)", 2011),
        ("No Child Left Behind / Every Student Succeeds Act (ESSA)", 2001),
        ("Immigration Reform measures (various enacted rules)", 1996),
        ("Energy Policy Act measures (various)", 2005),
        ("Telecommunications Act updates (FCC rules)", 1996),
        ("Clean Power Plan (and successor rules)", 2015),
        ("Federal Drug Administration (FDA) food & drug regulatory updates", 1906),
        ("Payment Card Industry / Financial data rules (e.g., anti-fraud)", 2000),
        ("Net Neutrality rules (FCC) - implemented periods", 2015),
        ("Privacy Shield (transatlantic frameworks historically)", 2016),
        ("Brownfields / Superfund environmental remediation rules", 1980),
        ("National Environmental Policy Act (NEPA) procedural rules", 1969),
        ("Transportation Safety rules (FAA / NHTSA regulations)", 1958),
    ]

    EU_POLICIES = [
        ("General Data Protection Regulation (GDPR)", 2018),
        ("EU Emissions Trading System (EU ETS reforms)", 2005),
        ("REACH (Registration, Evaluation, Authorization and Restriction of Chemicals)", 2007),
        ("Common Agricultural Policy (CAP) reforms", 1962),
        ("Digital Markets Act (DMA)", 2022),
        ("Digital Services Act (DSA)", 2022),
        ("NIS Directive (Network and Information Security)", 2016),
        ("EU Green Deal packages (implementation measures)", 2019),
        ("EU Battery Regulation", 2020),
        ("Circular Economy Action Plan measures", 2020),
        ("EU Energy Performance of Buildings Directive", 2010),
        ("EU Consumer Rights Directive (various updates)", 2011),
        ("EU Fisheries Common Policy measures", 1983),
        ("EU Tax Transparency / Anti-Tax Avoidance rules", 2016),
        ("Cross-border Insolvency / insolvency regulations", 2015),
        ("EU Whistleblowing Directive", 2019),
        ("Medical Devices Regulation (MDR)", 2017),
        ("Payment Services Directive 2 (PSD2)", 2015),
        ("EU Platform-to-Business Regulation", 2019),
        ("Urban Waste Management / Landfill Directive measures", 1999),
        ("Data Governance Act", 2022),
    ]

    UK_POLICIES = [
        ("Data Protection Act 2018 (UK implementation of GDPR)", 2018),
        ("Brexit: European Union (Withdrawal) Act", 2018),
        ("Climate Change Act 2008 (carbon targets & updates)", 2008),
        ("National Health Service reform measures (various)", 1948),
        ("Equality Act 2010", 2010),
        ("UK's Clean Air Strategy implementation", 2019),
        ("Modern Slavery Act 2015", 2015),
        ("UK Digital Strategy and Online Safety Bill measures", 2021),
        ("National Insurance / welfare policy changes (various)", 1946),
        ("Planning Act reforms and housing policies (various)", 2008),
        ("Education Act reforms (various significant updates)", 1944),
    ]

    CANADA_POLICIES = [
        ("Cannabis Act (legalization of recreational cannabis)", 2018),
        ("Personal Information Protection and Electronic Documents Act (PIPEDA)", 2000),
        ("Canadian Environmental Protection Act (CEPA) reforms", 1999),
        ("Canada Health Act measures (federal-provincial frameworks)", 1984),
        ("Indigenous Rights / Land Claims settlements and acts", 1982),
        ("Access to Information Act updates", 1983),
        ("Employment Insurance reforms and labour standards", 1996),
        ("Carbon pricing / federal carbon pricing backstop", 2018),
        ("Competition Act updates (antitrust rules)", 1986),
        ("Safe Food for Canadians Act", 2012),
    ]

    AUSTRALIA_POLICIES = [
        ("National Disability Insurance Scheme (NDIS) Act", 2013),
        ("Privacy Act 1988 (and updates)", 1988),
        ("Fair Work Act 2009", 2009),
        ("Carbon pricing / Emissions Reduction policies (various)", 2011),
        ("Australian Migration Act measures (various)", 1958),
        ("Competition and Consumer Act (ACCC rules)", 2010),
        ("Native Title Act (land rights)", 1993),
        ("National Health reforms / Medicare policy measures", 1984),
        ("Biosecurity Act (modernized)", 2015),
        ("Renewable Energy Target / Clean Energy policies", 2001),
    ]

    STAKEHOLDER_TYPES = [
        "Individual citizen",
        "NGO / Civil society",
        "Industry association",
        "Small business",
        "Academic / Researcher",
        "Legal expert",
        "Local government",
        "Union / Worker group",
        "Healthcare provider",
        "Environmental consultant",
    ]

    SENTIMENTS = ["supportive", "critical", "neutral", "mixed"]

    ASPECTS = [
        "the reporting requirements",
        "compliance timelines",
        "the funding model",
        "scope of exemptions",
        "data-sharing clauses",
        "enforcement mechanisms",
        "penalty provisions",
        "consultation process",
        "implementation roadmap",
        "transparency measures",
    ]

    TOPIC_TAGS = [
        "privacy",
        "economy",
        "health",
        "environment",
        "employment",
        "technology",
        "agriculture",
        "education",
        "transport",
        "tax",
        "safety",
        "consumer rights",
        "human rights",
        "trade",
        "subsidies",
    ]

    RECOMMENDED_ACTIONS = [
        "Adopt as-is",
        "Revise specific clauses",
        "Pilot first",
        "Conduct impact assessment",
        "Increase funding",
        "Provide exemptions for SMEs",
        "Improve transparency and reporting",
        "Strengthen enforcement",
        "Extend consultation period",
        "Add sunset clauses",
    ]

    # Population-weighted comment counts per policy by region
    REGION_COMMENT_WEIGHTS = {
        "India": 35,
        "USA": 12,
        "EU": 10,
        "UK": 6,
        "Canada": 5,
        "Australia": 5,
    }


# -----------------------------------------------------------------------------
# Generator
# -----------------------------------------------------------------------------
class PolicyDatasetGenerator:
    def __init__(self, seed: int = 42, output_dir: str = "/mnt/data/policy_dataset_final"):
        self.seed = seed
        random.seed(seed)
        np.random.seed(seed)

        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

        self.policies: List[Policy] = []
        self.comments: List[Comment] = []

        logger.info(f"Generator initialized (seed={seed}, output_dir='{self.output_dir}')")

    # ---- policy generation ----
    def generate_policies(self) -> int:
        policy_sets: List[Tuple[List[Tuple[str, int]], str]] = [
            (PolicyDatastore.INDIA_POLICIES, "India"),
            (PolicyDatastore.USA_POLICIES, "USA"),
            (PolicyDatastore.EU_POLICIES, "EU"),
            (PolicyDatastore.UK_POLICIES, "UK"),
            (PolicyDatastore.CANADA_POLICIES, "Canada"),
            (PolicyDatastore.AUSTRALIA_POLICIES, "Australia"),
        ]

        pid_counter = 1
        for policy_tuples, region in policy_sets:
            for name, year in policy_tuples:
                summary = self._make_summary(name, region, year)
                self.policies.append(
                    Policy(
                        policy_id=f"P{pid_counter:04d}",
                        policy_name=name,
                        region=region,
                        year=year,
                        policy_summary=summary,
                    )
                )
                pid_counter += 1

        logger.info(f"Generated {len(self.policies)} policies")
        return len(self.policies)

    # ---- comment generation ----
    def generate_comments(self) -> int:
        for p in self.policies:
            num_comments = PolicyDatastore.REGION_COMMENT_WEIGHTS.get(p.region, 15)

            for _ in range(num_comments):
                cid = str(uuid.uuid4())
                stakeholder = random.choice(PolicyDatastore.STAKEHOLDER_TYPES)
                sentiment = random.choices(
                    PolicyDatastore.SENTIMENTS, weights=[0.35, 0.35, 0.2, 0.1]
                )[0]
                aspect = random.choice(PolicyDatastore.ASPECTS)

                text = self._generate_comment_text(
                    policy_name=p.policy_name,
                    stakeholder=stakeholder,
                    sentiment=sentiment,
                    aspect=aspect,
                )

                length = len(text.split())
                length_label = self._categorize_length(length)

                tags = random.sample(
                    PolicyDatastore.TOPIC_TAGS,
                    k=random.choice([1, 2, 3]),
                )
                recommended_action = random.choice(PolicyDatastore.RECOMMENDED_ACTIONS)

                self.comments.append(
                    Comment(
                        synthetic_comment_id=cid,
                        policy_id=p.policy_id,
                        policy_name=p.policy_name,
                        region=p.region,
                        year=p.year,
                        comment_text=text,
                        stakeholder_type=stakeholder,
                        sentiment=sentiment,
                        aspect=aspect,
                        comment_length_words=length,
                        comment_length_label=length_label,
                        topic_tags=";".join(tags),
                        recommended_action=recommended_action,
                        language="en",
                        synthetic=True,
                    )
                )

        logger.info(f"Generated {len(self.comments)} comments")
        return len(self.comments)

    # ---- exports ----
    def export_csv(self):
        pol_df = pd.DataFrame([p.to_dict() for p in self.policies])
        com_df = pd.DataFrame([c.to_dict() for c in self.comments])

        pol_path = self.output_dir / "policies.csv"
        com_path = self.output_dir / "comments.csv"

        pol_df.to_csv(pol_path, index=False)
        com_df.to_csv(com_path, index=False)

        logger.info(f"CSV written: {pol_path}")
        logger.info(f"CSV written: {com_path}")
        return pol_path, com_path

    def export_json(self):
        pol_path = self.output_dir / "policies.json"
        com_path = self.output_dir / "comments.json"

        with open(pol_path, "w", encoding="utf-8") as f:
            json.dump([p.to_dict() for p in self.policies], f, indent=2, ensure_ascii=False)
        with open(com_path, "w", encoding="utf-8") as f:
            json.dump([c.to_dict() for c in self.comments], f, indent=2, ensure_ascii=False)

        logger.info(f"JSON written: {pol_path}")
        logger.info(f"JSON written: {com_path}")
        return pol_path, com_path

    def export_parquet(self):
        try:
            import pyarrow  # noqa: F401
        except ImportError:
            logger.warning("pyarrow not installed; skipping Parquet export")
            return None, None

        pol_df = pd.DataFrame([p.to_dict() for p in self.policies])
        com_df = pd.DataFrame([c.to_dict() for c in self.comments])

        pol_path = self.output_dir / "policies.parquet"
        com_path = self.output_dir / "comments.parquet"

        pol_df.to_parquet(pol_path, index=False)
        com_df.to_parquet(com_path, index=False)

        logger.info(f"Parquet written: {pol_path}")
        logger.info(f"Parquet written: {com_path}")
        return pol_path, com_path

    # ---- quality report ----
    def generate_quality_report(self) -> str:
        com_df = pd.DataFrame([c.to_dict() for c in self.comments])
        pol_df = pd.DataFrame([p.to_dict() for p in self.policies])

        lines = []
        lines.append("=" * 80)
        lines.append("POLICY DATASET QUALITY REPORT")
        lines.append("=" * 80)
        lines.append("")
        lines.append("Dataset statistics:")
        lines.append(f"  Total policies : {len(pol_df)}")
        lines.append(f"  Total comments : {len(com_df)}")
        lines.append(f"  Avg comments/policy : {len(com_df) / len(pol_df):.1f}")

        # Sentiment
        lines.append("")
        lines.append("1. Sentiment distribution:")
        for s, cnt in com_df["sentiment"].value_counts().items():
            pct = 100.0 * cnt / len(com_df)
            lines.append(f"   {s:10s}: {cnt:5d} ({pct:5.1f}%)")

        # Aspects
        lines.append("")
        lines.append("2. Aspect distribution:")
        for a, cnt in com_df["aspect"].value_counts().items():
            pct = 100.0 * cnt / len(com_df)
            lines.append(f"   {a:30s}: {cnt:5d} ({pct:5.1f}%)")

        # Regions
        lines.append("")
        lines.append("3. Region distribution:")
        for region in sorted(com_df["region"].unique()):
            sub = com_df[com_df["region"] == region]
            n_p = pol_df[pol_df["region"] == region].shape[0]
            pct = 100.0 * len(sub) / len(com_df)
            lines.append(
                f"   {region:10s}: {len(sub):5d} comments ({pct:5.1f}%) | {n_p} policies"
            )

        report = "\n".join(lines)
        path = self.output_dir / "quality_report.txt"
        path.write_text(report, encoding="utf-8")
        logger.info(f"Quality report written: {path}")
        return report

    # ---- helpers ----
    @staticmethod
    def _make_summary(name: str, region: str, year: int) -> str:
        text = (
            f"{name} ({region}, enacted {year}) - "
            f"policy/regulatory framework covering sectoral rules, "
            f"implementation measures, and stakeholder obligations."
        )
        return textwrap.shorten(text, width=240)

    @staticmethod
    def _categorize_length(n_words: int) -> str:
        if n_words < 25:
            return "short"
        if n_words < 60:
            return "medium"
        return "long"

    @staticmethod
    def _generate_comment_text(
        policy_name: str,
        stakeholder: str,
        sentiment: str,
        aspect: str,
    ) -> str:
        """Template-based synthetic comment with explicit aspect mention."""
        templates = {
            "supportive": [
                f"I strongly support {{policy}} as it addresses long-standing gaps "
                f"and improves outcomes. In particular, {aspect} is well designed.",
                f"As a {{stakeholder}}, I welcome the direction of {{policy}} and "
                f"especially the approach to {aspect}.",
            ],
            "critical": [
                f"I am concerned about parts of {{policy}}, especially {aspect}, "
                f"which may create unintended burdens.",
                f"While {{policy}} aims to solve real problems, {aspect} looks "
                f"unclear and could disadvantage smaller actors.",
            ],
            "neutral": [
                f"{{policy}} includes several interesting provisions, but more "
                f"analysis is needed on {aspect} before drawing conclusions.",
                f"Neutral overall on {{policy}}; the impact will depend on how "
                f"{aspect} is implemented in practice.",
            ],
            "mixed": [
                f"I have mixed views on {{policy}}. The goals seem positive, but "
                f"{aspect} could be risky without safeguards.",
                f"Support the intent behind {{policy}}, yet details of {aspect} "
                f"need refinement to avoid negative side effects.",
            ],
        }

        tmpl = random.choice(templates[sentiment])
        text = tmpl.format(policy=policy_name, stakeholder=stakeholder.lower())

        suggestions = [
            "Suggest clearer timelines for compliance.",
            "Recommend an independent review after 12–18 months.",
            "Need targeted financial support for affected groups.",
            "Provide training and outreach to stakeholders.",
            "Phase-in the most disruptive provisions.",
            "Ensure transparent reporting and public dashboards.",
        ]
        if random.random() < 0.6:
            text += " " + random.choice(suggestions)
        if random.random() < 0.2:
            text += " " + " ".join(random.sample(suggestions, 2))
        return text


# -----------------------------------------------------------------------------
# CLI
# -----------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(
        description="Generate synthetic, aspect-labeled policy comment dataset"
    )
    parser.add_argument("--seed", type=int, default=42, help="Random seed")
    parser.add_argument(
        "--output",
        type=str,
        default="/mnt/data/policy_dataset_final",
        help="Output directory for dataset files",
    )
    parser.add_argument(
        "--format",
        choices=["all", "csv", "json", "parquet"],
        default="all",
        help="Export format(s)",
    )
    parser.add_argument(
        "--report", action="store_true", help="Generate text quality_report.txt"
    )
    parser.add_argument(
        "--verbose", action="store_true", help="Enable DEBUG-level logging"
    )

    args = parser.parse_args()

    if args.verbose:
        logging.getLogger().setLevel(logging.DEBUG)

    gen = PolicyDatasetGenerator(seed=args.seed, output_dir=args.output)
    n_pols = gen.generate_policies()
    n_coms = gen.generate_comments()
    logger.info(f"Summary: {n_pols} policies, {n_coms} comments")

    if args.format in ("all", "csv"):
        gen.export_csv()
    if args.format in ("all", "json"):
        gen.export_json()
    if args.format in ("all", "parquet"):
        try:
            gen.export_parquet()
        except Exception as e:
            logger.error(f"Parquet export failed: {e}")

    if args.report:
        report = gen.generate_quality_report()
        print()
        print(report)

    logger.info(f"Done. Output directory: {gen.output_dir}")


if __name__ == "__main__":
    main()
