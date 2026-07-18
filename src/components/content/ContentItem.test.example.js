/**
 * ContentItem.test.js
 * Example unit test file for ContentItem component
 *
 * This is a reference template - copy and adapt for your components
 *
 * Testing Library: React Testing Library + Jest
 * Documentation: https://testing-library.com/docs/react-testing-library/intro/
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import ContentItem from './ContentItem';

// Mock data
const mockCarItem = {
  car_id: 143,
  car_name: 'Porsche 911 GT3 Cup (992)',
  category: 'Sports Car',
  price_usd: 11.95,
  logo_url: 'https://example.com/porsche.png',
  free_with_subscription: false,
};

const mockFreeCarItem = {
  car_id: 10,
  car_name: 'Mazda MX-5',
  category: 'Sports Car',
  price_usd: 0,
  logo_url: 'https://example.com/mazda.png',
  free_with_subscription: true,
};

// Mock callbacks
const mockOnToggleOwned = jest.fn();
const mockOnRatingChange = jest.fn();
const mockOnToggleFavorite = jest.fn();

// Reset mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});

describe('ContentItem Component', () => {
  /**
   * Basic Rendering Tests
   */
  describe('Rendering', () => {
    test('renders car name', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(screen.getByText('Porsche 911 GT3 Cup (992)')).toBeInTheDocument();
    });

    test('renders category and price', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(screen.getByText('Sports Car')).toBeInTheDocument();
      expect(screen.getByText('$11.95')).toBeInTheDocument();
    });

    test('renders image with correct alt text', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const image = screen.getByAltText('Porsche 911 GT3 Cup (992)');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', mockCarItem.logo_url);
    });

    test('shows FREE badge for free content', () => {
      render(
        <ContentItem
          item={mockFreeCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(screen.getByText('FREE')).toBeInTheDocument();
    });
  });

  /**
   * Ownership State Tests
   */
  describe('Ownership States', () => {
    test('shows "Not owned" when owned is false', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(screen.getByText('Not owned')).toBeInTheDocument();
    });

    test('shows "Owned" badge when owned is true', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      // Look for badge with "✓ Owned" text
      const ownedBadges = screen.getAllByText(/Owned/i);
      expect(ownedBadges.length).toBeGreaterThan(0);
    });

    test('applies owned class when owned', () => {
      const { container } = render(
        <ContentItem
          item={{ ...mockCarItem, owned: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const contentItem = container.querySelector('.content-item');
      expect(contentItem).toHaveClass('owned');
    });

    test('checkbox is checked when owned', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const checkbox = screen.getByRole('checkbox', {
        name: /mark porsche.*as owned/i
      });
      expect(checkbox).toBeChecked();
    });
  });

  /**
   * Favorite State Tests
   */
  describe('Favorite States', () => {
    test('applies favorite class when favorited', () => {
      const { container } = render(
        <ContentItem
          item={{ ...mockCarItem, owned: true, favorite: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const contentItem = container.querySelector('.content-item');
      expect(contentItem).toHaveClass('favorite');
    });

    test('shows favorite star overlay when favorited', () => {
      const { container } = render(
        <ContentItem
          item={{ ...mockCarItem, owned: true, favorite: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const starOverlay = container.querySelector('.favorite-star-overlay');
      expect(starOverlay).toBeInTheDocument();
    });
  });

  /**
   * Interaction Tests
   */
  describe('Interactions', () => {
    test('calls onToggleOwned when checkbox is clicked', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      expect(mockOnToggleOwned).toHaveBeenCalledTimes(1);
      expect(mockOnToggleOwned).toHaveBeenCalledWith(143, 'cars');
    });

    test('calls onToggleFavorite when favorite button is clicked (advanced mode)', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true }}
          type="cars"
          advancedMode={true}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const favoriteButton = screen.getByRole('button', {
        name: /add to favorites/i
      });
      fireEvent.click(favoriteButton);

      expect(mockOnToggleFavorite).toHaveBeenCalledTimes(1);
      expect(mockOnToggleFavorite).toHaveBeenCalledWith(143, 'cars');
    });
  });

  /**
   * Advanced Mode Tests
   */
  describe('Advanced Mode', () => {
    test('does not show star rating when advancedMode is false', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true }}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const ratingSection = screen.queryByLabelText(/rating/i);
      expect(ratingSection).not.toBeInTheDocument();
    });

    test('shows star rating when advancedMode is true and owned', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true, rating: 4 }}
          type="cars"
          advancedMode={true}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      // StarRating component should be rendered
      const ratingLabel = screen.getByText(/rating/i);
      expect(ratingLabel).toBeInTheDocument();
    });

    test('does not show favorite button when not owned', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: false }}
          type="cars"
          advancedMode={true}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const favoriteButton = screen.queryByRole('button', {
        name: /favorite/i
      });
      expect(favoriteButton).not.toBeInTheDocument();
    });
  });

  /**
   * Accessibility Tests
   */
  describe('Accessibility', () => {
    test('checkbox has proper aria-label', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-label', expect.stringContaining('Porsche'));
    });

    test('content item is an article with proper id', () => {
      render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const article = screen.getByRole('article');
      expect(article).toBeInTheDocument();

      const heading = screen.getByText('Porsche 911 GT3 Cup (992)');
      expect(heading).toHaveAttribute('id', 'content-143');
    });

    test('favorite button has proper aria-pressed state', () => {
      render(
        <ContentItem
          item={{ ...mockCarItem, owned: true, favorite: true }}
          type="cars"
          advancedMode={true}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const favoriteButton = screen.getByRole('button', {
        name: /remove from favorites/i
      });
      expect(favoriteButton).toHaveAttribute('aria-pressed', 'true');
    });
  });

  /**
   * Snapshot Tests
   */
  describe('Snapshots', () => {
    test('matches snapshot for not owned item', () => {
      const { container } = render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(container).toMatchSnapshot();
    });

    test('matches snapshot for owned item with rating', () => {
      const { container } = render(
        <ContentItem
          item={{ ...mockCarItem, owned: true, rating: 5, favorite: true }}
          type="cars"
          advancedMode={true}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(container).toMatchSnapshot();
    });
  });

  /**
   * Edge Cases
   */
  describe('Edge Cases', () => {
    test('handles missing logo_url gracefully', () => {
      const itemWithoutLogo = { ...mockCarItem, logo_url: null };

      render(
        <ContentItem
          item={itemWithoutLogo}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      const image = screen.getByAltText('Porsche 911 GT3 Cup (992)');
      expect(image).toHaveAttribute('src', '/images/placeholder-car.png');
    });

    test('handles very long car names', () => {
      const longNameItem = {
        ...mockCarItem,
        car_name: 'This is an extremely long car name that should be truncated or wrapped properly in the UI'
      };

      render(
        <ContentItem
          item={longNameItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      expect(screen.getByText(/This is an extremely long car name/)).toBeInTheDocument();
    });

    test('handles zero price for free content', () => {
      render(
        <ContentItem
          item={mockFreeCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      // Free items should not show price
      expect(screen.queryByText('$0')).not.toBeInTheDocument();
      expect(screen.getByText('FREE')).toBeInTheDocument();
    });
  });

  /**
   * Performance Tests
   */
  describe('Performance', () => {
    test('does not re-render unnecessarily with memo', () => {
      const { rerender } = render(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      // Re-render with same props
      rerender(
        <ContentItem
          item={mockCarItem}
          type="cars"
          advancedMode={false}
          onToggleOwned={mockOnToggleOwned}
          onRatingChange={mockOnRatingChange}
          onToggleFavorite={mockOnToggleFavorite}
        />
      );

      // Component should not re-render if props are the same (when using React.memo)
      // This test would require spy/mock on component render
    });
  });
});

/**
 * Integration Tests
 *
 * These tests verify how ContentItem works with parent components
 */
describe('ContentItem Integration', () => {
  test('works correctly in a list of items', () => {
    const items = [
      { ...mockCarItem, car_id: 1, car_name: 'Car 1' },
      { ...mockCarItem, car_id: 2, car_name: 'Car 2' },
      { ...mockCarItem, car_id: 3, car_name: 'Car 3' },
    ];

    render(
      <div>
        {items.map(item => (
          <ContentItem
            key={item.car_id}
            item={item}
            type="cars"
            advancedMode={false}
            onToggleOwned={mockOnToggleOwned}
            onRatingChange={mockOnRatingChange}
            onToggleFavorite={mockOnToggleFavorite}
          />
        ))}
      </div>
    );

    expect(screen.getByText('Car 1')).toBeInTheDocument();
    expect(screen.getByText('Car 2')).toBeInTheDocument();
    expect(screen.getByText('Car 3')).toBeInTheDocument();
  });

  test('maintains state when toggling ownership in list', async () => {
    render(
      <ContentItem
        item={mockCarItem}
        type="cars"
        advancedMode={false}
        onToggleOwned={mockOnToggleOwned}
        onRatingChange={mockOnRatingChange}
        onToggleFavorite={mockOnToggleFavorite}
      />
    );

    const checkbox = screen.getByRole('checkbox');

    // Toggle ownership
    await userEvent.click(checkbox);

    expect(mockOnToggleOwned).toHaveBeenCalledWith(143, 'cars');
  });
});

/**
 * Custom Matcher Examples
 *
 * You can create custom matchers for common assertions
 */
expect.extend({
  toBeOwnedContentItem(received) {
    const hasOwnedClass = received.classList.contains('owned');
    const hasOwnedBadge = received.querySelector('.badge-owned') !== null;

    const pass = hasOwnedClass && hasOwnedBadge;

    return {
      pass,
      message: () => pass
        ? 'Expected content item to not be in owned state'
        : 'Expected content item to be in owned state (class and badge)',
    };
  },
});

/**
 * Helper Functions
 *
 * Reusable test utilities
 */
const renderContentItem = (props = {}) => {
  const defaultProps = {
    item: mockCarItem,
    type: 'cars',
    advancedMode: false,
    onToggleOwned: mockOnToggleOwned,
    onRatingChange: mockOnRatingChange,
    onToggleFavorite: mockOnToggleFavorite,
  };

  return render(<ContentItem {...defaultProps} {...props} />);
};

// Usage example:
// renderContentItem({ item: { ...mockCarItem, owned: true } });
