import re
def analyze(resume, skills):
    if not isinstance(resume,str) or not resume.strip() or len(resume)>50000:
        raise ValueError("Provide 1–50,000 characters of resume text.")
    if not isinstance(skills,list) or not all(isinstance(s,str) for s in skills):
        raise ValueError("Provide a list of skills.")
    unique=list(dict.fromkeys(s.strip().lower() for s in skills if s.strip()))
    if not unique or len(unique)>100: raise ValueError("Provide 1–100 distinct skills.")
    matched=[s for s in unique if re.search(r"(?<![\w])"+re.escape(s)+r"(?![\w])",resume,re.I)]
    return {"score":round(100*len(matched)/len(unique)), "matched":matched,
            "missing":[s for s in unique if s not in matched],
            "note":"Review gaps honestly; never claim skills you do not have."}
