import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

describe('Button', () => {
  it('应该渲染按钮', () => {
    render(<Button>点击我</Button>);
    expect(screen.getByRole('button', { name: /点击我/i })).toBeInTheDocument();
  });

  it('应该支持不同的变体', () => {
    const { rerender } = render(<Button variant="default">默认</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();

    rerender(<Button variant="outline">轮廓</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('应该支持禁用状态', () => {
    render(<Button disabled>禁用按钮</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('应该支持点击事件', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>点击</Button>);
    
    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
