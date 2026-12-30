import unittest
from analyzer import analyze
class AnalyzerTests(unittest.TestCase):
    def test_match(self):
        self.assertEqual(analyze("Python and SQL",["Python","Docker","SQL"])["score"],67)
    def test_short_skill_boundary(self):
        self.assertEqual(analyze("JavaScript",["Java"])["matched"],[])
    def test_dedup(self):
        self.assertEqual(analyze("Python",["Python","python"])["score"],100)
    def test_empty(self):
        with self.assertRaises(ValueError): analyze("",["Python"])
if __name__=="__main__":unittest.main()
