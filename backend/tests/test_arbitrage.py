import pytest

from app.arbitrage.calculator import calculate_arbitrage, implied_probability_from_odds


def test_implied_probability_two_odds():
    odds = [2.1, 2.1]
    result = implied_probability_from_odds(odds)
    assert result > 0
    assert round(result, 2) == round(1/2.1 + 1/2.1, 2)


def test_calculate_arbitrage_detects_opportunity():
    odds = [2.1, 2.1]
    output = calculate_arbitrage(odds)
    assert output["implied_probability"] < 1
    assert output["roi"] > 0
    assert output["net_profit"] > 0
