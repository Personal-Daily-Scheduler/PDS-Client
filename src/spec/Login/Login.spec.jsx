import {
  render, screen, cleanup, fireEvent,
} from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import {
  afterEach, it, expect, describe, beforeEach,
} from "vitest";

import Login from "../../components/Login";

const formatTagerComponent = (targetComponent) => <BrowserRouter>{targetComponent}</BrowserRouter>;

describe("Login Component Test", () => {
  beforeEach(() => {
    render(formatTagerComponent(<Login />));
  });

  afterEach(() => {
    cleanup();
  });

  it("로그인 페이지에서 로그인 텍스트가 렌더링 되야 합니다.", () => {
    expect(screen.getByText("원하시는 로그인 방식을 선택해주세요.")).toBeInTheDocument();
  });

  it("로그인 페이지에서 게스트 로그인과 회원 로그인 버튼이 렌더되어야 합니다.", () => {
    expect(screen.getByText("게스트 로그인")).toBeInTheDocument();
    expect(screen.getByText("일반 회원 로그인")).toBeInTheDocument();
  });

  it("로그인 페이지에서 게스트 로그인을 클릭했을때 게스트 정보 입력 Input이 렌더되어야 합니다.", () => {
    fireEvent.click(screen.getByText("게스트 로그인"));

    expect(screen.getByPlaceholderText("이름을 입력해주세요")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("비밀번호를 입력해 주세요")).not.toBeInTheDocument();
  });

  it("로그인 페이지에서 회원 로그인을 클릭했을때 회원 정보 입력 Input이 렌더되어야 합니다.", () => {
    fireEvent.click(screen.getByText("게스트 로그인"));
    fireEvent.click(screen.getByText("일반 회원 로그인"));

    expect(screen.getByPlaceholderText("이메일을 입력해 주세요")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("비밀번호를 입력해 주세요")).toBeInTheDocument();
  });

  it("로그인 페이지에서 회원가입 버튼을 클릭했을때 회원가입 정보 입력 Input이 렌더되어야 합니다.", () => {
    fireEvent.click(screen.getByText("회원 가입 하기"));

    expect(screen.getByPlaceholderText("이름을 입력해 주세요")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("이메일을 입력해 주세요")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("비밀번호를 입력해 주세요")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("비밀번호를 한번 더 입력해 주세요")).toBeInTheDocument();
  });

  it("회원가입 창에서 로그인 버튼을 클릭했을때 다시 로그인 입력창으로 돌아와야 합니다.", () => {
    fireEvent.click(screen.getByText("회원 가입 하기"));
    fireEvent.click(screen.getByText("로그인 하기"));

    expect(screen.getByPlaceholderText("이메일을 입력해 주세요")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("비밀번호를 입력해 주세요")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("비밀번호를 한번 더 입력해 주세요")).not.toBeInTheDocument();
  });
});
